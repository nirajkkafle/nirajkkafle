import { useState } from 'react'
import type { CarDesign } from '../types'

interface SaveSharePanelProps {
  onSave: (name: string, description: string) => CarDesign
  onGetShareUrl: (design: CarDesign) => string
}

export function SaveSharePanel({ onSave, onGetShareUrl }: SaveSharePanelProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [shareUrl, setShareUrl] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleSave = () => {
    if (!name.trim()) return
    const design = onSave(name.trim(), description.trim())
    setShareUrl(onGetShareUrl(design))
    setCopied(false)
  }

  const handleCopy = async () => {
    if (!shareUrl) return
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="save-share-panel">
      <h2>Save &amp; Share</h2>
      <label className="field">
        <span>Design name</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="My street build"
        />
      </label>
      <label className="field">
        <span>Description</span>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Notes about this build…"
          rows={2}
        />
      </label>
      <button type="button" className="primary-button" onClick={handleSave} disabled={!name.trim()}>
        Save design
      </button>
      {shareUrl && (
        <div className="share-url-box">
          <input type="text" readOnly value={shareUrl} onFocus={(e) => e.target.select()} />
          <button type="button" onClick={handleCopy}>
            {copied ? 'Copied!' : 'Copy link'}
          </button>
        </div>
      )}
    </div>
  )
}
