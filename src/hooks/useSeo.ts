import { useEffect } from 'react'

interface SeoOptions {
  title: string
  description?: string
}

const SITE = 'Green City Arts & Sports Club'

/**
 * Lightweight document head manager — sets the page title and meta/OG description
 * without pulling in an extra dependency.
 */
export function useSeo({ title, description }: SeoOptions): void {
  useEffect(() => {
    const fullTitle = title === SITE ? title : `${title} · ${SITE}`
    document.title = fullTitle

    if (description) {
      setMeta('name', 'description', description)
      setMeta('property', 'og:description', description)
    }
    setMeta('property', 'og:title', fullTitle)
  }, [title, description])
}

function setMeta(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}
