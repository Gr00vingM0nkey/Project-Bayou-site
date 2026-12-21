'use client'

import { useEffect, useRef, useState } from 'react'

const SUBSTACK_ORIGIN = 'https://projectbayou.substack.com'

type SubstackEmbedProps = {
  slug: string
  title: string
}

export function SubstackEmbed({ slug, title }: SubstackEmbedProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState(470)
  const [src, setSrc] = useState(`${SUBSTACK_ORIGIN}/embed/p/${slug}`)

  useEffect(() => {
    const params = new URLSearchParams({
      origin: window.location.origin,
      fullURL: window.location.href,
    })
    setSrc(`${SUBSTACK_ORIGIN}/embed/p/${slug}?${params.toString()}`)

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== SUBSTACK_ORIGIN) return
      if (event.source !== iframeRef.current?.contentWindow) return

      const nextHeight = (event.data as { iframeHeight?: number } | null)
        ?.iframeHeight
      if (typeof nextHeight === 'number' && nextHeight > 0) {
        setHeight(nextHeight)
      }
    }

    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [slug])

  return (
    <div
      className="substack-post-embed"
      style={{ maxWidth: 500, marginTop: 10, marginBottom: 10, display: 'flex' }}
    >
      <iframe
        ref={iframeRef}
        src={src}
        title={`${title} — Project Bayou on Substack`}
        scrolling="no"
        sandbox="allow-scripts allow-same-origin allow-top-navigation allow-popups"
        height={height}
        style={{ border: 'none', display: 'block', width: '100%', flexGrow: 1 }}
      />
    </div>
  )
}
