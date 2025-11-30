import { Link } from 'react-router'

export function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center h-screen">
      <div className="bg-gray-100 flex flex-col items-center justify-center max-w-[580px] rounded-lg p-12 mx-4">
        <img src="/404.svg" alt="404" className="w-48 h-48" />
        <h2 className="mt-6 text-xl text-gray-600 font-semibold">
          Página não encontrada
        </h2>
        <div className="mt-6 text-md text-gray-500 flex flex-col items-center justify-center max-w-[400px]">
          <span className="text-md text-gray-500 text-wrap text-center">
            A página que você está tentando acessar não existe. Volte para a{' '}
            <Link
              to="/"
              className="text-blue-600 underline hover:text-blue-700"
            >
              página inicial
            </Link>
            .
          </span>
        </div>
      </div>
    </main>
  )
}
