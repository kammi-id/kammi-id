export interface RegionItem {
  code: string
  name: string
}

interface RegionApiResponse<T> {
  data: T
  is_success: boolean
  message: string
}

const BASE_URL = 'https://use.api.co.id'

const regionCode = (code: string) => {
  if (!/^\d+(?:\.\d+)*$/.test(code)) throw new Error('Kode wilayah tidak sah.')
  return encodeURIComponent(code)
}

const fetchRegionData = async <T>(endpoint: string): Promise<T> => {
  const token = process.env.API_CO_ID_TOKEN

  if (!token) {
    throw new Error('API_CO_ID_TOKEN is missing from environment variables')
  }

  const url = new URL(endpoint, BASE_URL)
  if (url.origin !== BASE_URL) throw new Error('Alamat API wilayah tidak sah.')
  const response = await fetch(url, {
    redirect: 'error',
    headers: {
      'x-api-co-id': token,
      'Content-Type': 'application/json'
    },
    cache: 'force-cache',
    next: { revalidate: 31536000 } // Cache for 1 year
  })

  if (!response.ok) {
    throw new Error(
      `Region API error: ${response.status} ${response.statusText}`
    )
  }

  try {
    const result = (await response.json()) as RegionApiResponse<T>
    if (!result.is_success) {
      throw new Error(result.message || 'API returned is_success: false')
    }
    return result.data
  } catch (error) {
    throw new Error(
      `Failed to parse JSON response from Region API: ${error instanceof Error ? error.message : String(error)}`
    )
  }
}

export const regionApi = {
  async getProvinces(): Promise<RegionItem[]> {
    return fetchRegionData<RegionItem[]>('/regional/indonesia/provinces')
  },

  async getCities(provinceCode: string): Promise<RegionItem[]> {
    return fetchRegionData<RegionItem[]>(
      `/regional/indonesia/provinces/${regionCode(provinceCode)}/regencies`
    )
  },

  async getDistricts(cityCode: string): Promise<RegionItem[]> {
    return fetchRegionData<RegionItem[]>(
      `/regional/indonesia/regencies/${regionCode(cityCode)}/districts`
    )
  },

  async getVillages(districtCode: string): Promise<RegionItem[]> {
    return fetchRegionData<RegionItem[]>(
      `/regional/indonesia/districts/${regionCode(districtCode)}/villages`
    )
  }
}
