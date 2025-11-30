import { api } from '@/lib/axios'

interface GetOriginalLinkResponse {
  id: string
  originalUrl: string
}

export async function getOriginalLink(
  shortUrl: string
): Promise<GetOriginalLinkResponse> {
  const response = await api.get<GetOriginalLinkResponse>(`/links/${shortUrl}`)
  return response.data
}
