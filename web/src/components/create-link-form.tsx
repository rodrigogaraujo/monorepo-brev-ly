import { useCreateLink } from '@/api/links/create-link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

const createLinkSchema = z.object({
  originalUrl: z.string().url('URL inválida').min(10).max(2048),
  shortUrl: z
    .string()
    .min(1, 'Campo obrigatório')
    .max(50, 'Máximo 50 caracteres')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Apenas letras, números, hífen e underscore'),
})

type CreateLinkFormData = z.infer<typeof createLinkSchema>

export function CreateLinkForm() {
  const { mutateAsync: createLink, isPending } = useCreateLink()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateLinkFormData>({
    resolver: zodResolver(createLinkSchema),
  })

  async function onSubmit(data: CreateLinkFormData) {
    try {
      const link = await createLink(data)
      toast.success('Link criado com sucesso!')
      reset()
      console.log('Link criado:', link)
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erro ao criar link')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="originalUrl" required>
          URL Original
        </Label>
        <Input
          id="originalUrl"
          placeholder="https://exemplo.com/url-muito-longa"
          error={errors.originalUrl?.message}
          {...register('originalUrl')}
        />
      </div>

      <div>
        <Label htmlFor="shortUrl" required>
          Identificador Curto
        </Label>
        <Input
          id="shortUrl"
          placeholder="meu-link"
          error={errors.shortUrl?.message}
          {...register('shortUrl')}
        />
      </div>

      <Button type="submit" isLoading={isPending} className="w-full">
        Encurtar Link
      </Button>
    </form>
  )
}
