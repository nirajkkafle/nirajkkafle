import type { CarDesign } from '../types'

const SHARE_PARAM = 'design'

export function encodeDesign(design: CarDesign): string {
  const json = JSON.stringify(design)
  return btoa(encodeURIComponent(json))
}

export function decodeDesign(encoded: string): CarDesign | null {
  try {
    const json = decodeURIComponent(atob(encoded))
    return JSON.parse(json) as CarDesign
  } catch {
    return null
  }
}

export function buildShareUrl(design: CarDesign): string {
  const url = new URL(window.location.href)
  url.searchParams.set(SHARE_PARAM, encodeDesign(design))
  return url.toString()
}

export function readDesignFromUrl(): CarDesign | null {
  const params = new URLSearchParams(window.location.search)
  const encoded = params.get(SHARE_PARAM)
  if (!encoded) return null
  return decodeDesign(encoded)
}

export function clearDesignFromUrl(): void {
  const url = new URL(window.location.href)
  url.searchParams.delete(SHARE_PARAM)
  window.history.replaceState({}, '', url.toString())
}
