import { api } from '@/lib/axios'

interface IncreaseAccessCountResponse {
  accessCount: number
}

export async function increaseAccessCount(
  id: string
): Promise<IncreaseAccessCountResponse> {
  const response = await api.post<IncreaseAccessCountResponse>(
    `/links/${id}/count`
  )
  return response.data
}
