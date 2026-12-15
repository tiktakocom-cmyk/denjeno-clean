'use client'

import { useState } from 'react'
import Icon from '@/components/icons'

export function CopyLinkButton() {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try { await navigator.clipboard.writeText(window.location.href) } catch {}
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button type="button" onClick={handleCopy} className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-label text-label-sm text-light-on-surface transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary">
      <Icon name="link" className="text-body-md text-light-on-surface-variant" />
      <span className="copy-label">{copied ? 'کپی شد!' : 'کپی لینک'}</span>
    </button>
  )
}
