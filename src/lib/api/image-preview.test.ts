import { expect, test } from 'bun:test'
import { createImagePreview, imagePreviewSrc } from './image-preview'

test('menolak dokumen sebelum membuat URL pratinjau', () => {
  expect(
    createImagePreview(new File([], 'a.jpg', { type: 'text/html' }))
  ).toBeNull()
})

test('hanya menampilkan URL gambar web atau blob lokal', () => {
  expect(imagePreviewSrc('data:text/html,abc')).toBeUndefined()
  expect(imagePreviewSrc('blob:https://invalid.example/id')).toBeUndefined()
  expect(imagePreviewSrc("https://example.com/a'b.jpg")).toBe(
    'https://example.com/a%27b.jpg'
  )
})
