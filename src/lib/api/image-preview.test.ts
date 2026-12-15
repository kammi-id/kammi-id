import { expect, test } from 'bun:test'
import { createImagePreview } from './image-preview'

test('menolak dokumen sebelum membuat URL pratinjau', () => {
  expect(
    createImagePreview(new File([], 'a.jpg', { type: 'text/html' }))
  ).toBeNull()
})
