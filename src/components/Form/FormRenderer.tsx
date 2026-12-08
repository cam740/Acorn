'use client'

import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { useRouter } from 'next/navigation'
import { type FormEvent, type ReactNode, useState } from 'react'

import type { Form } from '@/payload-types'
import { cn } from '@/lib/utils'

type Props = {
  form: Form
  /** "inline" puts every field and the button on one row (the "How can we help?" bar). */
  layout?: 'stack' | 'inline'
  /** Text colour scheme: labels and the outline button turn white on navy. */
  tone?: 'light' | 'dark'
  className?: string
  /** Extra values sent with every submission, e.g. { service: 'Rat control' }. */
  extra?: Record<string, string>
  /** Overrides the form's own button text. */
  submitLabel?: string
  /** Replaces the default button classes. */
  buttonClassName?: string
  /** Shown under the button. */
  footer?: ReactNode
}

type FormField = NonNullable<Form['fields']>[number]

const widthClass = (f: FormField, layout: Props['layout']) => {
  if (f.blockType === 'textarea' || f.blockType === 'message' || f.blockType === 'checkbox') return 'col-span-12'
  if (layout === 'inline') return 'col-span-12 sm:col-span-6 lg:col-span-3'
  const w = 'width' in f ? f.width : null
  if (w && w <= 50) return 'col-span-12 sm:col-span-6'
  return 'col-span-12'
}

export function FormRenderer({ form, layout = 'stack', tone = 'light', className, extra, submitLabel, buttonClassName, footer }: Props) {
  const router = useRouter()
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    if (fd.get('website')) return // honeypot
    setStatus('loading')
    setError(null)
    const submissionData = (form.fields || [])
      .filter((f) => 'name' in f && f.name)
      .map((f) => {
        const name = (f as { name: string }).name
        const v = fd.get(name)
        return { field: name, value: f.blockType === 'checkbox' ? (v ? 'Yes' : 'No') : String(v ?? '') }
      })
    for (const [field, value] of Object.entries(extra || {})) if (value) submissionData.push({ field, value })
    try {
      const res = await fetch('/api/form-submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: form.id, submissionData }),
      })
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.errors?.[0]?.message || 'Something went wrong')
      if (form.confirmationType === 'redirect' && form.redirect?.url) {
        router.push(form.redirect.url)
        return
      }
      setStatus('done')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong. Please call us instead.')
    }
  }

  const dark = tone === 'dark'

  if (status === 'done') {
    return (
      <div className={cn('rounded-md p-6', dark ? 'bg-white/10 text-white' : 'bg-puke text-black', className)}>
        {form.confirmationMessage ? (
          <LexicalRichText data={form.confirmationMessage as SerializedEditorState} className="wysiwyg" />
        ) : (
          <p className="mb-0 font-bold">Thank you. A member of our team will be in touch shortly.</p>
        )}
      </div>
    )
  }

  const inline = layout === 'inline'

  return (
    <form
      onSubmit={onSubmit}
      className={cn(inline ? 'flex flex-col items-end gap-4 lg:flex-row' : '', dark && 'text-white', className)}
    >
      <div className={cn('grid w-full flex-1 grid-cols-12 gap-x-5', inline ? 'gap-y-2' : 'gap-y-1')}>
        {(form.fields || []).map((f, i) => {
          const key = ('name' in f && f.name) || `f${i}`
          const wrap = cn('form-field', widthClass(f, layout))
          const id = `${form.id}-${key}`
          const label =
            'label' in f && f.label ? (
              <label htmlFor={id}>
                {f.label}
                {'required' in f && f.required ? <span className="sr-only"> (required)</span> : null}
              </label>
            ) : null
          const common = {
            id,
            name: 'name' in f ? f.name : undefined,
            required: 'required' in f ? Boolean(f.required) : false,
            className: 'form-input',
            // the one-line form shows its labels inside the boxes too
            placeholder: inline && 'label' in f && f.label ? f.label : undefined,
          }
          switch (f.blockType) {
            case 'message':
              return (
                <div key={i} className="col-span-12">
                  {f.message ? <LexicalRichText data={f.message as SerializedEditorState} className="wysiwyg" /> : null}
                </div>
              )
            case 'textarea':
              return (
                <div key={i} className={wrap}>
                  {label}
                  <textarea {...common} defaultValue={f.defaultValue ?? undefined} />
                </div>
              )
            case 'select':
              return (
                <div key={i} className={wrap}>
                  {label}
                  <select {...common} defaultValue={f.defaultValue ?? ''}>
                    {!f.defaultValue ? (
                      <option value="" disabled>
                        {f.placeholder || 'Select…'}
                      </option>
                    ) : null}
                    {(f.options || []).map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
              )
            case 'checkbox':
              return (
                <div key={i} className={cn(wrap, 'mt-4 flex items-center gap-4')}>
                  <input {...common} type="checkbox" className="h-3.5 w-3.5 shrink-0 accent-primary" defaultChecked={Boolean(f.defaultValue)} />
                  <label htmlFor={id} className="!m-0 text-sm font-semibold">
                    {f.label}
                  </label>
                </div>
              )
            case 'email':
            case 'number':
            case 'text':
            default:
              return (
                <div key={i} className={wrap}>
                  {label}
                  <input
                    {...common}
                    type={
                      f.blockType === 'email'
                        ? 'email'
                        : f.blockType === 'number'
                          ? 'number'
                          : 'name' in f && /phone|tel/i.test(f.name)
                            ? 'tel'
                            : 'text'
                    }
                    defaultValue={'defaultValue' in f && f.defaultValue != null ? String(f.defaultValue) : undefined}
                  />
                </div>
              )
          }
        })}
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className={cn(inline ? 'w-full lg:w-[225px]' : 'mt-6')}>
        <button
          type="submit"
          disabled={status === 'loading'}
          className={
            buttonClassName ||
            cn(
              'button w-full whitespace-nowrap',
              inline ? 'h-12 !py-0 lg:h-16' : 'lg:!w-auto',
              dark || inline ? 'border-white text-white hover:bg-white hover:text-tertiary' : 'button--secondary',
            )
          }
        >
          {status === 'loading' ? 'Sending…' : submitLabel || form.submitButtonLabel || 'Submit'}
        </button>
      </div>
      {footer}
      {error ? <p className="mt-3 mb-0 text-sm font-bold text-red-600">{error}</p> : null}
    </form>
  )
}
