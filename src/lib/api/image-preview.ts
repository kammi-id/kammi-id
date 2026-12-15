import { ACCEPTED_IMAGE_MIME_TYPES } from './upload-constraints'

export const createImagePreview = (file: File) => {
  if (!ACCEPTED_IMAGE_MIME_TYPES.split(',').includes(file.type)) return null
  return URL.createObjectURL(file.slice(0, file.size, file.type))
}

export const imagePreviewSrc = (value: string) => {
  const url = URL.parse(value, window.location.href)
  if (!url) return undefined
  const localBlob =
    url.protocol === 'blob:' && url.origin === window.location.origin
  if (!localBlob && url.protocol !== 'https:' && url.protocol !== 'http:') {
    return undefined
  }
  return url.href.replace(
    /[<>"']/g,
    (char) => '%' + char.charCodeAt(0).toString(16)
  )
}
