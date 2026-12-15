import { ACCEPTED_IMAGE_MIME_TYPES } from './upload-constraints'

export const createImagePreview = (file: File) => {
  if (!ACCEPTED_IMAGE_MIME_TYPES.split(',').includes(file.type)) return null
  return URL.createObjectURL(file.slice(0, file.size, file.type))
}
