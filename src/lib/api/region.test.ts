import { expect, test } from 'bun:test'
import { regionApi } from './region'

test('menolak pemisah jalur sebelum meminta data wilayah', async () => {
  await expect(regionApi.getCities('12/34')).rejects.toThrow('Kode wilayah')
  await expect(regionApi.getDistricts('12?34')).rejects.toThrow('Kode wilayah')
  await expect(regionApi.getVillages('..')).rejects.toThrow('Kode wilayah')
})
