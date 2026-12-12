import { useEffect } from 'react'

type OgTags = {
  title?: string
  description?: string
  image?: string
  url?: string
  site_name?: string
}

type TwitterTags = {
  card?: string
  title?: string
  description?: string
  image?: string
  creator?: string
  data1?: string
  data2?: string
}

export function usePageMeta({
  title,
  description,
  canonical,
  robots,
  og,
  twitter,
}: {
  title?: string
  description?: string
  canonical?: string
  robots?: string
  og?: OgTags
  twitter?: TwitterTags
}) {
  useEffect(() => {
    // Update document.title
    if (title) {
      ;(document as Document).title = title
    }

    // Update canonical link
    if (canonical !== undefined) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
      if (!link) {
        link = document.createElement('link') as HTMLLinkElement
        link.rel = 'canonical'
        document.head.appendChild(link)
      }
      ;(link as HTMLLinkElement).href = canonical
    }

    // Update robots meta
    if (robots !== undefined) {
      const meta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null
      if (robots) {
        if (!meta) {
          const newMeta = document.createElement('meta')
          ;(newMeta as HTMLMetaElement).name = 'robots'
          ;(newMeta as HTMLMetaElement).content = robots
          document.head.appendChild(newMeta)
        } else {
          meta.content = robots
        }
      } else {
        if (meta) meta.remove()
      }
    }

    // Update primary meta description
    if (description !== undefined) {
      const descMeta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null
      if (description) {
        if (!descMeta) {
          const newMeta = document.createElement('meta')
          ;(newMeta as HTMLMetaElement).name = 'description'
          ;(newMeta as HTMLMetaElement).content = description
          document.head.appendChild(newMeta)
        } else {
          ;(descMeta as HTMLMetaElement).content = description
        }
      } else {
        if (descMeta) descMeta.remove()
      }
    }

    // Open Graph tags
    if (og) {
      // og:title
      if (og.title !== undefined) {
        let ogTitle = document.querySelector('meta[property="og:title"]') as HTMLMetaElement | null
        if (!ogTitle) {
          ogTitle = document.createElement('meta')
          ogTitle.setAttribute('property', 'og:title')
          ;(ogTitle as HTMLMetaElement).content = og.title
          document.head.appendChild(ogTitle)
        } else {
          ;(ogTitle as HTMLMetaElement).content = og.title
        }
      }

      // og:description
      if (og.description !== undefined) {
        let ogDesc = document.querySelector('meta[property="og:description"]') as HTMLMetaElement | null
        if (!ogDesc) {
          ogDesc = document.createElement('meta')
          ogDesc.setAttribute('property', 'og:description')
          ;(ogDesc as HTMLMetaElement).content = og.description
          document.head.appendChild(ogDesc)
        } else {
          ;(ogDesc as HTMLMetaElement).content = og.description
        }
      }

      // og:url
      if (og.url !== undefined) {
        let ogUrl = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null
        if (!ogUrl) {
          ogUrl = document.createElement('meta')
          ogUrl.setAttribute('property', 'og:url')
          ;(ogUrl as HTMLMetaElement).content = og.url
          document.head.appendChild(ogUrl)
        } else {
          ;(ogUrl as HTMLMetaElement).content = og.url
        }
      }

      // og:site_name
      if (og.site_name !== undefined) {
        let ogSiteName = document.querySelector('meta[property="og:site_name"]') as HTMLMetaElement | null
        if (!ogSiteName) {
          ogSiteName = document.createElement('meta')
          ogSiteName.setAttribute('property', 'og:site_name')
          ;(ogSiteName as HTMLMetaElement).content = og.site_name
          document.head.appendChild(ogSiteName)
        } else {
          ;(ogSiteName as HTMLMetaElement).content = og.site_name
        }
      }

      // og:image
      if (og.image !== undefined) {
        let ogImage = document.querySelector('meta[property="og:image"]') as HTMLMetaElement | null
        if (!ogImage) {
          ogImage = document.createElement('meta')
          ogImage.setAttribute('property', 'og:image')
          ;(ogImage as HTMLMetaElement).content = og.image
          document.head.appendChild(ogImage)
        } else {
          ;(ogImage as HTMLMetaElement).content = og.image
        }
      }
    }

    // Twitter/X Card tags
    if (twitter) {
      // twitter:card
      if (twitter.card !== undefined) {
        let twCard = document.querySelector('meta[name="twitter:card"]') as HTMLMetaElement | null
        if (!twCard) {
          twCard = document.createElement('meta')
          twCard.setAttribute('name', 'twitter:card')
          ;(twCard as HTMLMetaElement).content = twitter.card
          document.head.appendChild(twCard)
        } else {
          ;(twCard as HTMLMetaElement).content = twitter.card
        }
      }

      // twitter:title
      if (twitter.title !== undefined) {
        let twTitle = document.querySelector('meta[name="twitter:title"]') as HTMLMetaElement | null
        if (!twTitle) {
          twTitle = document.createElement('meta')
          twTitle.setAttribute('name', 'twitter:title')
          ;(twTitle as HTMLMetaElement).content = twitter.title
          document.head.appendChild(twTitle)
        } else {
          ;(twTitle as HTMLMetaElement).content = twitter.title
        }
      }

      // twitter:description
      if (twitter.description !== undefined) {
        let twDesc = document.querySelector('meta[name="twitter:description"]') as HTMLMetaElement | null
        if (!twDesc) {
          twDesc = document.createElement('meta')
          twDesc.setAttribute('name', 'twitter:description')
          ;(twDesc as HTMLMetaElement).content = twitter.description
          document.head.appendChild(twDesc)
        } else {
          ;(twDesc as HTMLMetaElement).content = twitter.description
        }
      }

      // twitter:image
      if (twitter.image !== undefined) {
        let twImage = document.querySelector('meta[name="twitter:image"]') as HTMLMetaElement | null
        if (!twImage) {
          twImage = document.createElement('meta')
          twImage.setAttribute('name', 'twitter:image')
          ;(twImage as HTMLMetaElement).content = twitter.image
          document.head.appendChild(twImage)
        } else {
          ;(twImage as HTMLMetaElement).content = twitter.image
        }
      }

      // twitter:creator
      if (twitter.creator !== undefined) {
        let twCreator = document.querySelector('meta[name="twitter:creator"]') as HTMLMetaElement | null
        if (!twCreator) {
          twCreator = document.createElement('meta')
          twCreator.setAttribute('name', 'twitter:creator')
          ;(twCreator as HTMLMetaElement).content = twitter.creator
          document.head.appendChild(twCreator)
        } else {
          ;(twCreator as HTMLMetaElement).content = twitter.creator
        }
      }
    }
  }, [title, description, canonical, robots, og, twitter])
}

export function useOgImage(url: string) {
  useEffect(() => {
    const ogImage = document.querySelector('meta[property="og:image"]') as HTMLMetaElement | null
    if (ogImage) {
      ogImage.content = url
    }
  }, [url])
}