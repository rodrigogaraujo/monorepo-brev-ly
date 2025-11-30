import { api } from '@/lib/axios'
import type { Link } from '@/types/link'
import { useMutation, useQueryClient } from '@tanstack/react-query'

interface CreateLinkRequest {
  originalUrl: string
  shortUrl: string
}

async function createLink(data: CreateLinkRequest): Promise<Link> {
  const response = await api.post<Link>('/links', data)
  return response.data
}

export function useCreateLink() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createLink,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['links'] })
    },
  })
}
