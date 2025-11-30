import { deleteLink } from '@/api/links/delete-link'
import { Button } from '@/components/ui/button'
import { env } from '@/env'
import { queryClient } from '@/lib/react-query'
import { copyToClipboard } from '@/lib/utils'
import type { Link as LinkType } from '@/types/link'
import { useMutation } from '@tanstack/react-query'
import { Copy, Trash } from 'phosphor-react'
import { Link } from 'react-router'
import { toast } from 'sonner'

export function LinkCard({ link }: { link: LinkType }) {
  const fullLink = `${env.VITE_APP_URL}/${link.shortUrl}`

  const { mutateAsync: deleteLinkFn, isPending: isDeletingLink } = useMutation({
    mutationFn: () => deleteLink(link.id),
    onSuccess: () => {
      toast.success('Link deletado com sucesso')
      queryClient.invalidateQueries({ queryKey: ['links'] })
    },
    onError: error => {
      console.log(error)
      toast.error('Erro ao deletar link')
    },
  })

  async function handleDeleteLink() {
    const confirmed = window.confirm(
      `Tem certeza que deseja deletar o link ${link.shortUrl}? Esta ação não pode ser desfeita.`
    )
    if (confirmed) {
      await deleteLinkFn()
    }
  }

  async function handleCopyLink() {
    const success = await copyToClipboard(fullLink)
    if (success) {
      toast.success('Link copiado!', {
        description: `${fullLink}`,
      })
    } else {
      toast.error('Erro ao copiar link')
    }
  }

  return (
    <>
      <div className="flex items-center justify-between w-full mt-4.5">
        <div className="flex flex-col justify-center gap-1">
          <Link
            className="text-md text-blue-base"
            to={`http://${fullLink}`}
            target="_blank"
          >
            {fullLink}
          </Link>
          <span className="text-sm text-gray-500">{link.originalUrl}</span>
        </div>
        <div className="flex items-center justify-center">
          <span className="text-sm text-gray-500">
            {link.accessCount} acessos
          </span>
        </div>
        <div className="flex gap-1">
          <Button
            variant="secondary"
            className="size-8 p-0"
            onClick={handleCopyLink}
            disabled={isDeletingLink}
            aria-label="Copiar link"
          >
            <Copy className="size-4" />
          </Button>
          <Button
            variant="secondary"
            className="size-8 p-0"
            onClick={handleDeleteLink}
            disabled={isDeletingLink}
            aria-label="Deletar link"
          >
            <Trash className="size-4" />
          </Button>
        </div>
      </div>
      <div className="border w-full border-gray-200 mt-4.5" />
    </>
  )
}
