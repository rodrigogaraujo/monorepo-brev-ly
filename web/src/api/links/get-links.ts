import { api } from '@/lib/axios'
import type { Link } from '@/types/link'
import { useQuery } from '@tanstack/react-query'

interface GetLinksResponse {
  links: Link[]
  total: number
}

interface GetLinksParams {
  searchQuery?: string
  sortBy?: 'createdAt'
  sortDirection?: 'asc' | 'desc'
  page?: number
  pageSize?: number
}

export async function getLinks(
  params?: GetLinksParams
): Promise<GetLinksResponse> {
  const response = await api.get<GetLinksResponse>('/links', { params })
  return response.data
}

export function useGetLinks(params?: GetLinksParams) {
  return useQuery({
    queryKey: ['links', params],
    queryFn: () => getLinks(params),
    staleTime: 1000 * 60, // 1 minute
  })
}
