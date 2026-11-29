#!/usr/bin/env python3
"""
Scrape acornenvironment.com (WordPress, theme "acorn-theme") into a JSON export
that `scripts/import/seed.ts` loads into Payload.

  python3 scripts/import/scrape.py            # uses ./.wp-cache, fetches what's missing
  python3 scripts/import/scrape.py --refresh  # re-download everything
  WP_CACHE=/some/dir python3 scripts/import/scrape.py   # keep the download cache elsewhere

Requires: beautifulsoup4, lxml  (pip install beautifulsoup4 lxml)

The theme builds every page from ACF flexible-content sections, and prints an HTML
comment after each one naming its template ("<!--/Two column text with image -->").
Each of those section types maps to one Payload layout block in src/blocks/config.ts.
The REST API supplies the page list, hierarchy, dates and Yoast SEO fields; the
rendered HTML supplies the sections. Rich text is kept as cleaned HTML (keys ending
in `_html`) and images as {"$media": url}; seed.ts converts both.
"""
from __future__ import annotations

import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
from urllib.parse import urljoin, urlparse

from bs4 import BeautifulSoup, Comment, NavigableString, Tag

SITE = 'https://www.acornenvironment.com'
API = f'{SITE}/wp-json/wp/v2'
ROOT = Path(__file__).resolve().parents[2]
CACHE = Path(os.environ.get('WP_CACHE') or ROOT / '.wp-cache')
OUT = Path(__file__).resolve().parent / 'data' / 'content.json'
REFRESH = '--refresh' in sys.argv
UA = {'User-Agent': 'Mozilla/5.0 (site-migration)'}

# The WordPress "posts page": rebuilt as a CMS page with a post grid block.
BLOG_PATH = '/help-and-advice'

# ---------------------------------------------------------------- fetching


def cache_path(url: str) -> Path:
    return CACHE / re.sub(r'[^a-zA-Z0-9]+', '_', url)[-180:]


def fetch(url: str):
    CACHE.mkdir(parents=True, exist_ok=True)
    path = cache_path(url)
    if path.exists() and not REFRESH:
        return path.read_text('utf-8')
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
            path.write_bytes(data)
            return data.decode('utf-8', 'replace')
        except urllib.error.HTTPError as e:
            if e.code in (404, 410):
                return None
            if attempt == 3:
                print(f'  ! failed {url}: {e}', file=sys.stderr)
                return None
        except Exception as e:  # noqa: BLE001
            if attempt == 3:
                print(f'  ! failed {url}: {e}', file=sys.stderr)
                return None
        time.sleep(2 ** attempt)


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):  # noqa: ANN002
        return None


def probe(url: str) -> tuple[int, str | None]:
    """Status + Location of a URL without following redirects (cached)."""
    CACHE.mkdir(parents=True, exist_ok=True)
    path = cache_path('probe:' + url)
    if path.exists() and not REFRESH:
        code, loc = path.read_text().split('\n', 1)
        return int(code), (loc or None)
    opener = urllib.request.build_opener(NoRedirect)
    code, loc = 0, None
    try:
        req = urllib.request.Request(url, headers=UA, method='HEAD')
        with opener.open(req, timeout=30) as r:
            code = r.status
    except urllib.error.HTTPError as e:
        code, loc = e.code, e.headers.get('Location')
    except Exception:  # noqa: BLE001
        return 0, None
    path.write_text(f'{code}\n{loc or ""}')
    return code, loc


def api_all(endpoint: str, params='') -> list:
    out, page = [], 1
    while True:
        txt = fetch(f'{API}/{endpoint}?per_page=100&page={page}{params}')
        if not txt:
            break
        try:
            data = json.loads(txt)
        except json.JSONDecodeError:
            break
        if not isinstance(data, list) or not data:
            break
        out += data
        if len(data) < 100:
            break
        page += 1
    return out


# ---------------------------------------------------------------- helpers


def txt(el) -> str:
    return re.sub(r'\s+', ' ', el.get_text(' ', strip=True)).strip() if el else ''


def local(url: str | None) -> str:
    """Make site URLs relative and drop trailing slashes (the Next.js site has none)."""
    if not url:
        return ''
    u = url.strip()
    u = re.sub(r'^https?://(www\.)?acornenvironment\.com', '', u, flags=re.I)
    if u.startswith('tel:'):
        u = 'tel:' + re.sub(r'\s+', '', u[4:])
    if u.startswith('/') and len(u) > 1 and not u.startswith('/wp-content/'):
        m = re.match(r'^([^?#]*?)/?([?#].*)?$', u)
        if m:
            u = (m.group(1) or '/') + (m.group(2) or '')
    return u or '/'


def path_of(url: str) -> str:
    p = urlparse(url).path.rstrip('/')
    return p or '/'


def img_url(img: Tag | None) -> str | None:
    if not img:
        return None
    src = img.get('data-src') or img.get('src') or ''
    if not src or src.startswith('data:'):
        srcset = img.get('data-srcset') or img.get('srcset') or ''
        src = srcset.split(',')[0].strip().split(' ')[0] if srcset else ''
    if not src:
        return None
    return urljoin(SITE + '/', src)


def media(img: Tag | None, alt: str | None = None):
    u = img_url(img)
    if not u:
        return None
    return {'$media': u, 'alt': alt if alt is not None else (img.get('alt') or '').strip()}


def strip_comments(el: Tag):
    for c in el.find_all(string=lambda t: isinstance(t, Comment)):
        c.extract()


def clean_html(nodes) -> str:
    """Serialise a list of nodes to tidy HTML for the Lexical converter."""
    parts = []
    for n in nodes:
        if isinstance(n, Comment):
            continue
        if isinstance(n, NavigableString):
            if n.strip():
                parts.append(f'<p>{n.strip()}</p>')
            continue
        if not isinstance(n, Tag):
            continue
        n = BeautifulSoup(str(n), 'lxml').body.contents[0] if str(n).strip() else None
        if not isinstance(n, Tag):
            continue
        strip_comments(n)
        for bad in n.find_all(['script', 'style', 'svg', 'button', 'input', 'noscript']):
            bad.decompose()
        # unwrap layout wrappers so the converter sees headings/paragraphs/lists
        for d in n.find_all(['div', 'span', 'section', 'font']):
            d.unwrap()
        for a in n.find_all('a'):
            href = a.get('href')
            attrs = {'href': local(href)} if href else {}
            if a.get('target') == '_blank':
                attrs['target'] = '_blank'
            a.attrs = attrs
        for img in n.find_all('img'):
            u = img_url(img)
            if u:
                img.attrs = {'src': u, 'alt': img.get('alt', '')}
            else:
                img.decompose()
        for t in n.find_all(True):
            if t.name not in ('a', 'img', 'iframe', 'td', 'th'):
                t.attrs = {}
        if n.name in ('div', 'span', 'section'):
            parts.append(clean_html(list(n.children)))
            continue
        if n.name not in ('a', 'img', 'iframe'):
            n.attrs = {}
        parts.append(str(n))
    html = ''.join(parts)
    html = re.sub(r'<p>(\s|&nbsp;|\xa0)*</p>', '', html)
    return html.strip()


def button_appearance(a: Tag) -> str:
    cls = ' '.join(a.get('class', []))
    for k in ('secondary', 'outline', 'white'):
        if f'button--{k}' in cls:
            return k
    return 'primary'


def link_of(a: Tag | None, label: str | None = None, appearance=False):
    if not a or not a.get('href'):
        return None
    out = {
        'type': 'custom',
        'url': local(a['href']),
        'label': label if label is not None else txt(a),
        'newTab': a.get('target') == '_blank',
    }
    if appearance:
        out['appearance'] = button_appearance(a)
    return out


def buttons(el: Tag | None):
    if not el:
        return []
    out = []
    for a in el.find_all('a', class_='button'):
        lk = link_of(a, appearance=True)
        if lk and lk['label']:
            out.append({'link': lk})
    return out


def is_button_wrap(el: Tag) -> bool:
    return isinstance(el, Tag) and el.name == 'div' and bool(el.find('a', class_='button')) and not el.find(['p', 'h2', 'h3', 'ul'])


# ---------------------------------------------------------------- forms (Gravity Forms)

FORMS: dict[str, dict] = {}


def slug(s: str) -> str:
    return re.sub(r'[^a-z0-9]+', '_', s.lower()).strip('_') or 'field'


def parse_gform(wrapper: Tag) -> str | None:
    form = wrapper.find('form')
    if not form:
        return None
    fid = form.get('data-formid') or (form.get('id') or '').replace('gform_', '')
    key = f'gf{fid}'
    if key in FORMS:
        return key
    fields = []
    for f in form.select('.gfield'):
        cls = ' '.join(f.get('class', []))
        if 'gfield--type-honeypot' in cls or 'gform_hidden' in cls or 'gfield--type-hidden' in cls:
            continue
        label_el = f.select_one('.gfield_label, legend')
        label = txt(label_el.select_one('.gform-field-label__text') or label_el) if label_el else ''
        required = 'gfield_contains_required' in cls
        width = 25 if 'width-quarter' in cls else 50 if 'width-half' in cls else 33 if 'width-third' in cls else 100
        inp = f.find(['input', 'select', 'textarea'])
        ph = inp.get('placeholder') if inp else None
        base = {'name': slug(label), 'label': label, 'required': required, 'width': width}
        if 'gfield--type-consent' in cls:
            clabel = txt(f.select_one('.ginput_container_consent label')) or label
            fields.append({'blockType': 'checkbox', 'name': 'consent', 'label': clabel, 'required': required})
        elif 'gfield--type-select' in cls:
            opts = [{'label': txt(o), 'value': o.get('value') or txt(o)} for o in f.find_all('option')]
            fields.append({**base, 'blockType': 'select', 'options': opts, 'placeholder': ph, 'defaultValue': opts[0]['value'] if opts else None})
        elif 'gfield--type-textarea' in cls:
            fields.append({**base, 'blockType': 'textarea', 'placeholder': ph})
        elif 'gfield--type-email' in cls:
            fields.append({**base, 'blockType': 'email', 'placeholder': ph})
        else:
            fields.append({**base, 'blockType': 'text', 'placeholder': ph})
    submit = form.select_one('.gform_footer button, .gform_footer input[type=submit]')
    FORMS[key] = {
        'title': {'gf1': 'Quick enquiry (How can we help?)', 'gf3': 'Contact form'}.get(key, f'Form {fid}'),
        'submitButtonLabel': (txt(submit) or (submit.get('value') if submit else '') or 'Submit'),
        'fields': fields,
    }
    return key


# ---------------------------------------------------------------- section parsers


def text_column(col: Tag):
    """Split a text column into rich text, a feature list and buttons."""
    strip_comments(col)
    inner = col
    # full-bleed variant wraps content in a narrower div
    narrow = col.find('div', class_='lg:w-3/4', recursive=False)
    if narrow:
        inner = narrow
    features, btns, rest = [], [], []
    for c in inner.children:
        if isinstance(c, Tag) and c.name == 'div' and c.find('div', class_='flex-row') and c.find('h3'):
            for row in c.find_all('div', class_='flex-row', recursive=False):
                icon = row.find('img')
                body = row.find('div', class_='pl-6')
                h = body.find('h3') if body else None
                text_el = body.find('div') if body else None
                features.append({
                    'icon': media(icon),
                    'title': txt(h),
                    'content_html': clean_html(list(text_el.children)) if text_el else '',
                })
        elif isinstance(c, Tag) and is_button_wrap(c):
            btns += buttons(c)
        elif isinstance(c, Tag) and c.name == 'div' and not txt(c) and not c.find('img'):
            continue
        else:
            rest.append(c)
    return clean_html(rest), features, btns


def parse_two_column(sec: Tag):
    full = 'overflow-hidden' in sec.get('class', [])
    cls = sec.get('class', [])
    bg = 'grey' if 'bg-gray-100' in cls else 'tertiary' if 'bg-tertiary' in cls else 'white'
    wrap = sec.find('div', recursive=False)
    cols = wrap.find_all('div', recursive=False)
    img_col = next((c for c in cols if 'tertiary-headers' not in c.get('class', [])), None)
    text_col = next((c for c in cols if 'tertiary-headers' in c.get('class', [])), None)
    image_right = bool(img_col and 'lg:order-last' in img_col.get('class', []))
    img = img_col.find('img') if img_col else None
    logos = []
    if img_col:
        lw = img_col.find('div', class_='flex-wrap')
        if lw:
            logos = [m for m in (media(i) for i in lw.find_all('img')) if m]
            lw.decompose()
            img = img_col.find('img')
    html, features, btns = text_column(text_col) if text_col else ('', [], [])
    return {
        'blockType': 'textImage',
        'style': 'fullBleed' if full else 'contained',
        'background': bg if full else 'white',
        'imagePosition': 'right' if image_right else 'left',
        'image': media(img),
        'logos': logos,
        'content_html': html,
        'features': features,
        'links': btns,
    }


def parse_generic(sec: Tag):
    box = sec.find('div', class_='generic') or sec
    html, features, btns = text_column(box)
    return {'blockType': 'textBlock', 'content_html': html, 'links': btns}


def parse_heading_text(sec: Tag):
    grid = sec.find('div', class_='container')
    left, right = grid.find_all('div', recursive=False)[:2]
    html, _, btns = text_column(right)
    return {'blockType': 'headingText', 'heading': txt(left.find(['h2', 'h3'])), 'content_html': html, 'links': btns}


def parse_columns(sec: Tag):
    cont = sec.find('div', class_='container')
    head = cont.find('div', class_='tertiary-headers', recursive=False)
    heading, sub, intro = '', '', ''
    if head:
        heading = txt(head.find('h2'))
        sub = txt(head.find('h3'))
        intro = clean_html(head.find_all('p'))
    else:
        heading = txt(cont.find('h2', recursive=False))
        sd = cont.find('div', class_='text-3xl', recursive=False)
        sub = txt(sd)
    items = []
    style = 'cards'
    if cont.find('div', class_='blog-card'):
        for card in cont.select('div.blog-card'):
            box = card.parent
            colour = 'primary' if 'bg-primary' in card['class'] else 'tertiary' if 'bg-tertiary' in card['class'] else 'light'
            body = card.find_next_sibling('div')
            # the card's button is an <a> wrapping a <button>; other links are inline in the text
            a = next((x for x in body.find_all('a') if x.find('button')), None) if body else None
            label = txt(a.find('button')) if a and a.find('button') else txt(a)
            if a:
                a.extract()
            items.append({
                'title': txt(card.find('h3')),
                'colour': colour,
                'content_html': clean_html(list(body.children)) if body else '',
                'link': link_of(a, label) if a else None,
            })
            del box
    elif 'dark:text-white' in sec.get('class', []):
        style = 'imageCards'
        for a in cont.select('div.box-border > a'):
            items.append({
                'title': txt(a.find('h3')),
                'image': media(a.find('img')),
                'link': link_of(a, txt(a.find('button'))),
            })
    else:
        style = 'locations'
        for a in cont.select('div.box-border > a'):
            items.append({'title': txt(a.find('h3')), 'link': link_of(a, txt(a.find('h3')))})
    cta = None
    band = cont.find('div', class_='secondary-content')
    if band:
        phone = band.find_next_sibling('div')
        pa = phone.find('a') if phone else None
        cta = {
            'heading': txt(band.find(['h2', 'h3'])),
            'content_html': clean_html(band.find_all('p')),
            'link': link_of(pa) if pa else None,
        }
    foot = None
    for d in cont.find_all('div', class_='text-center', recursive=False):
        if d.find('a', class_='button'):
            b = buttons(d)
            foot = b[0]['link'] if b else None
    return {
        'blockType': 'columns',
        'style': style,
        'heading': heading,
        'subheading': sub,
        'intro_html': intro,
        'items': items,
        **({'cta': cta, 'showCta': True} if cta else {}),
        **({'footerLink': foot} if foot else {}),
    }


def parse_logos(sec: Tag):
    head = sec.find('div', class_='text-center')
    h = head.find(['h2', 'h3']) if head else None
    return {
        'blockType': 'logos',
        'heading': txt(h),
        'headingSize': 'large' if h and h.name == 'h2' else 'small',
        'intro': txt(head.find('p')) if head else '',
        'logos': [{'image': m} for m in (media(i) for i in sec.select('ul img')) if m],
    }


def parse_faq(sec: Tag):
    box = sec.find('div', class_='container-sm') or sec
    items = []
    for it in box.select('.accordion__item'):
        q = it.find('h3')
        a = it.select_one('.toggle-container > div') or it.select_one('.toggle-container')
        items.append({'question': txt(q), 'answer_html': clean_html(list(a.children)) if a else ''})
    return {'blockType': 'faq', 'heading': txt(box.find('h2')), 'items': items}


TESTIMONIALS: dict[tuple[str, str], dict] = {}


def parse_reviews(sec: Tag):
    for bq in sec.select('blockquote'):
        name = txt(bq.select_one('.text-primary'))
        quote = txt(bq.select_one('.min-h-\\[170px\\]') or bq.find('p', class_='text-xl'))
        quote = quote.strip().strip('"').strip('“”').strip()
        key = (name, quote[:60])
        if name and quote and key not in TESTIMONIALS:
            TESTIMONIALS[key] = {'key': f't{len(TESTIMONIALS) + 1}', 'name': name, 'content': quote, 'rating': 5}
    head = sec.find('div', class_='tertiary-headers')
    logo = sec.select_one('div.container img')
    bgs = [i for i in sec.find_all('img', recursive=False)]
    return {
        'blockType': 'reviews',
        'heading': txt(head.find('h2')) if head else '',
        'logo': media(logo),
        'backgroundImage': media(bgs[-1]) if bgs else None,
    }


def parse_usps(sec: Tag):
    side = sec.find('div', class_='side-heading')
    items = []
    for li in sec.select('ul.usps > li'):
        ps = li.find_all('p', recursive=True)
        title = li.find('p', class_='font-bold')
        body = li.find('div', class_='leading-[1.3]')
        items.append({'icon': media(li.find('img')), 'title': txt(title), 'content': txt(body)})
        del ps
    return {
        'blockType': 'usps',
        'heading': txt(side.find('h2')) if side else '',
        'text': txt(side.find('p')) if side else '',
        'items': items,
    }


def parse_form(sec: Tag):
    cls = sec.get('class', [])
    style = 'horizontal' if 'horizontal' in cls else 'light' if 'bg-white' in cls else 'dark'
    wrapper = sec.select_one('.gform_wrapper')
    form_key = parse_gform(wrapper) if wrapper else None
    if style == 'horizontal':
        side = sec.select_one('.bg-tertiary')
        sa = side.find('a') if side else None
        return {
            'blockType': 'formBlock',
            'style': style,
            'content_html': clean_html([sec.find(['h3', 'h2'])]) if sec.find(['h3', 'h2']) else '',
            'sideLabel': txt(side.find('p')) if side else '',
            'phoneLink': link_of(sa) if sa else None,
            'form': {'$form': form_key} if form_key else None,
        }
    left = sec.select_one('div.container > div')
    text = left.select_one('.text-xl') if left else None
    pa = None
    if left:
        for a in left.find_all('a'):
            if 'border-2' in ' '.join(a.get('class', [])):
                pa = a
    return {
        'blockType': 'formBlock',
        'style': style,
        'content_html': clean_html(list(text.children)) if text else '',
        'phoneLink': link_of(pa) if pa else None,
        'form': {'$form': form_key} if form_key else None,
    }


def parse_footer_cta(sec: Tag):
    a = sec.find('a', class_='button')
    return {
        'blockType': 'ctaBanner',
        'heading': txt(sec.find(['h2', 'h3'])),
        'text': txt(sec.find('p')),
        'link': link_of(a, appearance=True) if a else None,
    }


def parse_fullwidth_cta(sec: Tag):
    box = sec.select_one('.bg-primary') or sec
    a = box.find('a', class_='button')
    if a:
        a.extract()
    imgs = sec.find_all('img', recursive=False)
    return {
        'blockType': 'fullwidthCta',
        'variant': 'large' if 'large-cta' in sec.get('class', []) else 'overlay',
        'content_html': clean_html(list(box.children)),
        'link': link_of(a, appearance=True) if a else None,
        'image': media(imgs[-1]) if imgs else None,
    }


def parse_areas(sec: Tag):
    head = sec.find('div', class_='container-md')
    fa = sec.select_one('#areaSearch')
    flink = fa.find_previous('a') if fa else None
    items = []
    for p in sec.select('#itemsContainer p'):
        a = p.find('a')
        if a:
            items.append({'name': txt(a), 'url': local(a.get('href'))})
    return {
        'blockType': 'areas',
        'heading': txt(head.find('h2')) if head else '',
        'intro': txt(head.find('p')) if head else '',
        'filterLabel': txt(flink) if flink else 'Find your town:',
        'filterUrl': local(flink.get('href')) if flink else None,
        'placeholder': fa.get('placeholder') if fa else 'Filter by place name',
        'items': items,
    }


def parse_team(sec: Tag):
    cont = sec.find('div', class_='container')
    cols = cont.find_all('div', recursive=False)
    img_col = next(c for c in cols if c.find('img'))
    text_col = next(c for c in cols if c is not img_col)
    a = img_col.find('a', class_='button')
    bio = text_col.select_one('.team-profile-bio')
    return {
        'blockType': 'teamProfile',
        'name': txt(text_col.find('h3')),
        'role': txt(text_col.find('p')),
        'bio_html': clean_html(list(bio.children)) if bio else '',
        'image': media(img_col.find('img')),
        'link': link_of(a, appearance=True) if a else None,
        'imagePosition': 'right' if 'lg:order-last' in ' '.join(img_col.get('class', [])) or cols.index(img_col) > 0 else 'left',
        'background': 'grey' if any('bg-[' in c for c in sec.get('class', [])) else 'white',
    }


def parse_stacked(sec: Tag):
    conts = sec.find_all('div', class_='container', recursive=False)
    intro = clean_html(list(conts[0].find('div').children)) if conts and conts[0].find('div') else ''
    items = []
    for row in sec.select('div.container > div.flex'):
        texty = row.select_one('.texty') or row
        img = row.find('img')
        textbox = row.find('div', class_='bg-tertiary')
        items.append({
            'content_html': clean_html(list(texty.children)),
            'image': media(img),
            'imagePosition': 'left' if textbox and 'lg:order-last' in textbox.get('class', []) else 'right',
        })
    return {'blockType': 'stacked', 'intro_html': intro, 'items': items}


def parse_sponsor(sec: Tag):
    d = sec.select_one('.sponsors-block__desktop') or sec
    content = d.select_one('.sponsors-block__content')
    by = d.select_one('.sponsors-block__desktop-sponsor')
    return {
        'blockType': 'sponsor',
        'content_html': clean_html(list(content.children)) if content else '',
        'backgroundImage': media(d.select_one('.sponsors-block__desktop-bg img')),
        'crest': media(d.select_one('.sponsors-block__desktop-crest')),
        'kit': media(d.select_one('.sponsors-block__desktop-kit')),
        'sponsoredByLabel': txt(by.find('span')) if by else 'Sponsored by',
        'sponsorLogo': media(by.find('img')) if by else None,
    }


def parse_image(sec: Tag):
    return {'blockType': 'imageBlock', 'image': media(sec.find('img'))}


def parse_gallery(sec: Tag):
    intro = sec.find('div', class_='container-sm')
    imgs = []
    for it in sec.select('.gallery__item'):
        full = it.get('data-src')
        im = it.find('img')
        if full:
            imgs.append({'image': {'$media': urljoin(SITE, full), 'alt': im.get('alt', '') if im else ''}})
        elif im:
            imgs.append({'image': media(im)})
    return {'blockType': 'gallery', 'intro_html': clean_html(list(intro.children)) if intro else '', 'images': imgs}


def parse_map(el: Tag):
    ifr = el.find('iframe')
    return {
        'blockType': 'map',
        'heading': txt(el.find(['h2', 'h3'])),
        'embedUrl': ifr.get('src') if ifr else '',
        'title': ifr.get('title') if ifr else '',
    }


def parse_news(sec: Tag):
    h = sec.find('h2')
    return {'blockType': 'latestPosts', 'heading': txt(h) or 'Industry news', 'limit': 8}


def parse_home_hero(sec: Tag):
    h1 = sec.find('h1')
    spans = h1.find_all('span', recursive=False) if h1 else []
    sub = sec.find('p', class_='text-2xl')
    btns = buttons(sec)
    call = sec.select_one('div.lg\\:hidden a')
    return {
        'blockType': 'homeHero',
        'headingLine1': txt(spans[0]) if spans else txt(h1),
        'headingLine2': txt(spans[1]) if len(spans) > 1 else '',
        'subheading': txt(sub),
        'links': btns,
        'mobileCall': link_of(call) if call else None,
        'image': media(sec.find('img', recursive=False)),
    }


def parse_page_hero(sec: Tag):
    box = sec.select_one('div.container > div') or sec
    strip_comments(box)
    head = box.find('div', class_='mb-8') or box
    h1 = head.find('h1')
    if h1:
        h1.extract()
    btns = buttons(box)
    img = sec.find('img', recursive=False)
    return {
        'blockType': 'pageHero',
        'heading': txt(h1),
        'content_html': clean_html(list(head.children)) if head is not box else '',
        'links': btns,
        'image': media(img),
    }


NAMED = {
    'Two column text with image': parse_two_column,
    'Generic text block': parse_generic,
    'Multiple columns with image': parse_columns,
    '.Logos/accreditations': parse_logos,
    'Frequently asked questions': parse_faq,
    'Reviews carousel': parse_reviews,
    'USPS with image': parse_usps,
    'Form': parse_form,
    'Fullwidth CTA': parse_fullwidth_cta,
    'Large CTA': parse_fullwidth_cta,
    'Footer call to action': parse_footer_cta,
    'Areas we cover': parse_areas,
    'Team profile': parse_team,
    '.stacked-blocks': parse_stacked,
    'Sponsors': parse_sponsor,
    'Image': parse_image,
    'Heading with text': parse_heading_text,
    '.product-gallery': parse_gallery,
}

UNHANDLED: dict[str, int] = {}


def section_name(el: Tag) -> str | None:
    for sib in el.next_siblings:
        if isinstance(sib, Comment):
            return sib.strip().lstrip('/').strip()
        if isinstance(sib, Tag):
            return None
        if isinstance(sib, NavigableString) and sib.strip():
            return None
    return None


def parse_layout(soup: BeautifulSoup, page_path: str) -> list:
    main = soup.find('main')
    if not main:
        return []
    candidates: list[tuple[Tag, str]] = []
    for el in main.find_all(['section', 'div']):
        cls = el.get('class', [])
        name = section_name(el)
        if 'hero--home' in cls:
            candidates.append((el, '#homeHero'))
        elif 'hero--inner' in cls:
            candidates.append((el, '#pageHero'))
        elif 'news-carousel' in cls:
            candidates.append((el, '#news'))
        elif el.name == 'div' and 'map' in cls and 'section' in cls:
            candidates.append((el, '#map'))
        elif name in NAMED and el.name == 'section':
            candidates.append((el, name))
    # drop candidates nested inside another candidate (except inside the news carousel,
    # whose unclosed markup swallows the sections that follow it)
    out = []
    kept: list[Tag] = []
    for el, name in candidates:
        parent_c = next((k for k in kept if el in k.descendants), None)
        if parent_c is not None and 'news-carousel' not in parent_c.get('class', []):
            continue
        kept.append(el)
        out.append((el, name))
    blocks = []
    for el, name in out:
        el_copy = BeautifulSoup(str(el), 'lxml').find(el.name)
        if name == '#news':
            for inner in el_copy.find_all(['section', 'footer']):
                if inner is not el_copy:
                    inner.decompose()
        try:
            if name == '#homeHero':
                b = parse_home_hero(el_copy)
            elif name == '#pageHero':
                b = parse_page_hero(el_copy)
            elif name == '#news':
                b = parse_news(el_copy)
            elif name == '#map':
                b = parse_map(el_copy)
            else:
                b = NAMED[name](el_copy)
        except Exception as e:  # noqa: BLE001
            print(f'  ! {page_path}: failed to parse "{name}": {e}', file=sys.stderr)
            UNHANDLED[name] = UNHANDLED.get(name, 0) + 1
            continue
        if b:
            blocks.append(b)
    # sections the parser does not know about
    for el in main.find_all(['section'], recursive=True):
        n = section_name(el)
        if n and n not in NAMED and n not in ('hero--home', 'Flexible blocks', 'Scripts'):
            UNHANDLED[n] = UNHANDLED.get(n, 0) + 1
    return blocks


def add_anchor(soup: BeautifulSoup, layout: list):
    """Buttons like "Book a visit" jump to #book-a-visit: point that at the page's main form."""
    main = soup.find('main')
    if not main or not main.find('a', href='#book-a-visit'):
        return
    forms = [b for b in layout if b['blockType'] == 'formBlock']
    target = next((b for b in forms if b['style'] != 'horizontal'), forms[0] if forms else None)
    if target:
        target['anchor'] = 'book-a-visit'


# ---------------------------------------------------------------- SEO


def meta_of(item: dict) -> dict:
    y = item.get('yoast_head_json') or {}
    img = (y.get('og_image') or [{}])[0].get('url')
    robots = y.get('robots') or {}
    return {
        'title': (y.get('title') or '').strip() or None,
        'description': (y.get('description') or y.get('og_description') or '').strip() or None,
        'image': {'$media': img, 'alt': ''} if img else None,
        'noIndex': robots.get('index') == 'noindex',
    }


# ---------------------------------------------------------------- header / footer


def parse_header(soup: BeautifulSoup) -> dict:
    h = soup.find('header')
    top = h.select_one('.cta-banner')
    rating = top.find('img') if top else None
    top_links = []
    if top:
        for d in top.select('div.flex.space-x-4 > div'):
            a = d.find('a')
            icon = d.find('img')
            iu = img_url(icon) or ''
            top_links.append({
                'icon': 'phone' if 'phone' in iu else 'pin',
                'label': txt(a),
                'url': local(a.get('href')),
            })

    def walk(ul):
        out = []
        for li in ul.find_all('li', recursive=False):
            a = li.find('a')
            sub = li.find('ul')
            out.append({'label': txt(a), 'url': local(a.get('href')), 'children': walk(sub) if sub else []})
        return out

    nav = walk(h.select_one('#menu-primary-menu'))
    cta = h.select_one('a.button')
    return {
        'ratingImage': media(rating, alt='Rated 4.8 on Google'),
        'topLinks': top_links,
        'logo': media(h.select_one('img.logo'), alt='Acorn Environment Services Ltd'),
        'navItems': nav,
        'ctaButton': link_of(cta) if cta else None,
    }


SOCIAL = [('facebook', 'facebook'), ('linkedin', 'linkedin'), ('twitter', 'x'), ('instagram', 'instagram'), ('goo.gl/maps', 'google'), ('google', 'google'), ('youtube', 'youtube')]


def parse_footer(soup: BeautifulSoup) -> dict:
    f = soup.find('footer')
    cols = f.select('div.lg\\:-mx-3 > div')
    logo = cols[0].find('img') if cols else None
    info = cols[1] if len(cols) > 1 else None
    address = ''
    phone = email = None
    if info:
        ps = info.find_all('p')
        address = '\n'.join(s.strip() for s in ps[0].get_text('\n').split('\n') if s.strip()) if ps else ''
        for a in info.find_all('a'):
            if a['href'].startswith('tel:'):
                phone = txt(a)
            elif a['href'].startswith('mailto:'):
                email = txt(a)
    menu = [{'label': txt(a), 'url': local(a['href'])} for a in f.select('#menu-footer-menu a')]
    socials = []
    for a in f.select('ul.flex a'):
        href = a.get('href', '')
        plat = next((p for k, p in SOCIAL if k in href), None)
        if plat:
            socials.append({'platform': plat, 'url': href})
    badges = [{'image': media(i, alt=(i.get('title') or ''))} for i in cols[-1].find_all('img', recursive=False)] if cols else []
    groups = []
    for t in f.select('.top-level-link'):
        target = f.find(id=t.get('data-target'))
        links = [{'label': txt(a), 'url': local(a['href'])} for a in (target.select('a') if target else [])]
        groups.append({'title': txt(t.find('span')), 'links': links})
    bottom = f.find_all('div', class_='lg:justify-between')
    copyright_text, credit = '', {}
    full = txt(f)
    m = re.search(r'©\s*\d{4}\s*([^©]*?Ltd)', full)
    if m:
        copyright_text = m.group(1).strip()
    ca = None
    for a in f.find_all('a'):
        if 'ownyourspace' in a.get('href', '') or 'Own Your Space' in txt(a):
            ca = a
    if ca:
        # <a href="…">Website created by</a> Own Your Space
        after = ''.join(str(x) for x in ca.next_siblings if isinstance(x, NavigableString)).strip()
        credit = {'creditText': txt(ca), 'creditLabel': after or 'Own Your Space', 'creditUrl': ca.get('href')}
    del bottom
    return {
        'logo': media(logo, alt='Acorn Environment Services Ltd'),
        'address': address,
        'phone': phone,
        'email': email,
        'menu': menu,
        'socials': socials,
        'badges': badges,
        'linkGroups': groups,
        'copyright': copyright_text or 'Acorn Environment Services Ltd',
        **credit,
    }


# ---------------------------------------------------------------- posts


def parse_post_hero(soup: BeautifulSoup) -> dict:
    hero = soup.find('section', class_='hero')
    if not hero:
        return {}
    bc = hero.select('#breadcrumbs a')
    rt = hero.find(string=re.compile('reading time', re.I))
    return {
        'breadcrumbLabel': txt(bc[1]) if len(bc) > 1 else None,
        'readingTime': txt(rt.parent.find('span')) if rt and rt.parent else None,
    }


# ---------------------------------------------------------------- main


def main():
    print('Fetching page list…')
    pages = api_all('pages', '&_fields=id,slug,link,parent,title,date,modified,yoast_head_json,menu_order,featured_media,status')
    posts = api_all('posts', '&_fields=id,slug,link,title,date,excerpt,content,categories,featured_media,yoast_head_json,status')
    cats = api_all('categories', '&_fields=id,slug,name,count')
    cat_by_id = {c['id']: c for c in cats}
    media_items = {}

    def featured(mid: int):
        if not mid:
            return None
        if mid not in media_items:
            t = fetch(f'{API}/media/{mid}?_fields=source_url,alt_text')
            media_items[mid] = json.loads(t) if t else {}
        m = media_items[mid]
        return {'$media': m['source_url'], 'alt': m.get('alt_text') or ''} if m.get('source_url') else None

    # Card images from the blog listing: a fallback for featured images the REST API hides (401)
    listing_images: dict[str, dict] = {}
    for n in range(1, 6):
        html = fetch(f'{SITE}{BLOG_PATH}/' + (f'page/{n}/' if n > 1 else ''))
        if not html:
            break
        found = 0
        for art in BeautifulSoup(html, 'lxml').select('article'):
            a = art.find('a', href=True)
            img = art.find('img')
            if a and img:
                listing_images[path_of(a['href'])] = media(img)
                found += 1
        if not found:
            break

    out_pages, out_posts, redirects = [], [], []
    by_id = {p['id']: p for p in pages}
    header = footer = None
    internal_hrefs: set[str] = set()

    for p in sorted(pages, key=lambda x: x['link']):
        path = path_of(p['link'])
        code, loc = probe(p['link'])
        if code in (301, 302, 307, 308) and loc:
            redirects.append([path, local(loc)])
            print(f'  page {path} redirects to {local(loc)}')
            continue
        html = fetch(p['link'])
        if not html:
            continue
        soup = BeautifulSoup(html, 'lxml')
        if not soup.find('main'):
            continue
        if header is None:
            header, footer = parse_header(soup), parse_footer(soup)
        for a in soup.select('main a[href]'):
            internal_hrefs.add(a['href'])
        title = BeautifulSoup(p['title']['rendered'], 'lxml').get_text()
        parent = by_id.get(p['parent'])
        if path == BLOG_PATH:
            h1 = soup.find('h1')
            layout = [{'blockType': 'postGrid', 'heading': txt(h1) or title, 'perPage': 12}]
        else:
            layout = parse_layout(soup, path)
        add_anchor(soup, layout)
        out_pages.append({
            'wpId': p['id'],
            'path': path,
            'slug': 'home' if path == '/' else p['slug'],
            'parentPath': path_of(parent['link']) if parent else None,
            'title': 'Home' if path == '/' else title,
            'layout': layout,
            'meta': meta_of(p),
        })
        print(f'  page {path}: {len(layout)} blocks')

    for p in posts:
        path = path_of(p['link'])
        code, loc = probe(p['link'])
        if code in (301, 302, 307, 308) and loc:
            redirects.append([path, local(loc)])
            print(f'  post {path} redirects to {local(loc)}')
            continue
        html = fetch(p['link'])
        if not html:
            continue
        soup = BeautifulSoup(html, 'lxml')
        if not soup.find('main'):
            continue
        for a in soup.select('main a[href]'):
            internal_hrefs.add(a['href'])
        hero = parse_post_hero(soup)
        layout = parse_layout(soup, path)
        add_anchor(soup, layout)
        if not layout and p.get('content', {}).get('rendered'):
            # Classic-editor post without theme sections: keep its body as a text block
            body = BeautifulSoup(p['content']['rendered'], 'lxml').body
            layout = [{'blockType': 'textBlock', 'content_html': clean_html(list(body.children)) if body else '', 'links': []}]
        excerpt = BeautifulSoup(p['excerpt']['rendered'], 'lxml').get_text(' ', strip=True)
        out_posts.append({
            'wpId': p['id'],
            'slug': p['slug'],
            'title': BeautifulSoup(p['title']['rendered'], 'lxml').get_text(),
            'publishedAt': p['date'] + '.000Z' if len(p['date']) == 19 else p['date'],
            'excerpt': excerpt[:300] if excerpt else '',
            'featuredImage': featured(p.get('featured_media')) or listing_images.get(path) or meta_of(p)['image'],
            'categories': [{'slug': cat_by_id[c]['slug'], 'title': cat_by_id[c]['name']} for c in p['categories'] if c in cat_by_id],
            'readingTime': hero.get('readingTime'),
            'layout': layout,
            'meta': meta_of(p),
        })
        print(f'  post {path}: {len(layout)} blocks')

    # ------------------------------------------------ redirects
    page_paths = {pg['path'] for pg in out_pages}
    post_paths = {f"/{po['slug']}" for po in out_posts}
    for p in pages:
        path = path_of(p['link'])
        if path in page_paths:
            redirects.append([f"/?page_id={p['id']}", path])
            redirects.append([f"/?p={p['id']}", path])
    for p in posts:
        path = path_of(p['link'])
        if path in post_paths:
            redirects.append([f"/?p={p['id']}", path])
    for c in cats:
        redirects.append([f"/category/{c['slug']}", BLOG_PATH])
    redirects += [
        ['/news', BLOG_PATH],
        ['/blog', BLOG_PATH],
        ['/author/admin', BLOG_PATH],
        ['/feed', '/'],
    ] + [[f'{BLOG_PATH}/page/{n}', f'{BLOG_PATH}?page={n}'] for n in range(2, 6)]
    # Old internal links still used in the content: mirror what the live site's
    # Redirection plugin does with them.
    known = page_paths | post_paths
    for href in sorted(internal_hrefs):
        u = local(href)
        if not u.startswith('/') or u.startswith('/wp-content') or '#' in u or '?' in u or u in known:
            continue
        code, loc = probe(SITE + u + '/')
        if code in (301, 302, 307, 308) and loc:
            target = local(loc)
            if target != u and target.rstrip('/') != u:
                redirects.append([u, target])
        elif code == 404:
            print(f'  ! broken internal link on live site: {u}', file=sys.stderr)
    seen = set()
    redirects = [r for r in redirects if not (r[0] in seen or seen.add(r[0])) and r[0] != r[1]]

    settings = {
        'siteName': 'Acorn Environment Services Ltd',
        'phone': footer.get('phone') if footer else None,
        'email': footer.get('email') if footer else None,
        'address': footer.get('address') if footer else None,
    }

    data = {
        'pages': out_pages,
        'posts': out_posts,
        'testimonials': list(TESTIMONIALS.values()),
        'forms': FORMS,
        'header': header,
        'footer': footer,
        'settings': settings,
        'redirects': redirects,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=1, ensure_ascii=False))
    print(f'\nWrote {OUT.relative_to(ROOT)}: {len(out_pages)} pages, {len(out_posts)} posts, '
          f'{len(TESTIMONIALS)} testimonials, {len(FORMS)} forms, {len(redirects)} redirects')
    if UNHANDLED:
        print('Unhandled section types:', UNHANDLED)


if __name__ == '__main__':
    main()
