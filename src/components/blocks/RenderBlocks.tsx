import { Areas, FormBlock, LatestPosts, Reviews } from './Dynamic'
import { HomeHero, PageHero } from './Heroes'
import {
  Columns,
  CtaBanner,
  Faq,
  FullwidthCta,
  Gallery,
  HeadingText,
  ImageBlock,
  Logos,
  MapBlock,
  Sponsor,
  Stacked,
  TeamProfile,
  TextBlock,
  TextImage,
  Usps,
} from './Sections'
import {
  SvcAreas,
  SvcCards,
  SvcCta,
  SvcFaq,
  SvcForm,
  SvcGrid,
  SvcHero,
  SvcIconCards,
  SvcPanels,
  SvcProcess,
  SvcReviews,
  SvcRows,
  SvcTrust,
} from './service/Service'
import { SvBlogIndex } from './service/Blog'
import type { Crumb, LayoutBlock } from './types'

type Ctx = { crumbs?: Crumb[]; page?: number; excludePostId?: number }

function Block({ block, ctx }: { block: LayoutBlock; ctx: Ctx }) {
  switch (block.blockType) {
    case 'homeHero':
      return <HomeHero block={block} />
    case 'pageHero':
      return <PageHero block={block} crumbs={ctx.crumbs} />
    case 'textImage':
      return <TextImage block={block} />
    case 'textBlock':
      return <TextBlock block={block} />
    case 'headingText':
      return <HeadingText block={block} />
    case 'columns':
      return <Columns block={block} />
    case 'usps':
      return <Usps block={block} />
    case 'logos':
      return <Logos block={block} />
    case 'faq':
      return <Faq block={block} />
    case 'reviews':
      return <Reviews block={block} />
    case 'formBlock':
      return <FormBlock block={block} />
    case 'ctaBanner':
      return <CtaBanner block={block} />
    case 'fullwidthCta':
      return <FullwidthCta block={block} />
    case 'areas':
      return <Areas block={block} />
    case 'teamProfile':
      return <TeamProfile block={block} />
    case 'stacked':
      return <Stacked block={block} />
    case 'sponsor':
      return <Sponsor block={block} />
    case 'imageBlock':
      return <ImageBlock block={block} />
    case 'gallery':
      return <Gallery block={block} />
    case 'map':
      return <MapBlock block={block} />
    case 'latestPosts':
      return <LatestPosts block={block} excludeId={ctx.excludePostId} />
    case 'postGrid':
      return <SvBlogIndex block={block} page={ctx.page} crumbs={ctx.crumbs} />
    case 'svcHero':
      return <SvcHero block={block} crumbs={ctx.crumbs} />
    case 'svcTrust':
      return <SvcTrust block={block} />
    case 'svcReviews':
      return <SvcReviews block={block} />
    case 'svcGrid':
      return <SvcGrid block={block} />
    case 'svcPanels':
      return <SvcPanels block={block} />
    case 'svcRows':
      return <SvcRows block={block} />
    case 'svcIconCards':
      return <SvcIconCards block={block} />
    case 'svcProcess':
      return <SvcProcess block={block} />
    case 'svcCta':
      return <SvcCta block={block} />
    case 'svcFaq':
      return <SvcFaq block={block} />
    case 'svcForm':
      return <SvcForm block={block} />
    case 'svcCards':
      return <SvcCards block={block} />
    case 'svcAreas':
      return <SvcAreas block={block} />
    default:
      return null
  }
}

export function RenderBlocks({ blocks, ...ctx }: { blocks?: LayoutBlock[] | null } & Ctx) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block, i) => (
        <Block key={block.id || `${block.blockType}-${i}`} block={block} ctx={ctx} />
      ))}
    </>
  )
}
