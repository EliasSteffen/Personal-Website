import { useEffect } from 'react'

interface DocumentMetadataOptions {
  title: string
  description: string
}

export function useDocumentMetadata({
  title,
  description,
}: DocumentMetadataOptions): void {
  useEffect(() => {
    document.title = title

    let metaDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      document.head.append(metaDescription)
    }
    metaDescription.setAttribute('content', description)
  }, [description, title])
}
