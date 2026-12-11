import { createFileRoute } from '@tanstack/react-router'
import { RegisterForm } from '../../components/RegisterForm'

export const Route = createFileRoute('/_auth/sign-up')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 px-4 py-10">
      <section className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg sm:p-8">
        <h1 className="mb-6 text-center text-2xl font-bold text-zinc-900">Criar conta</h1>
        <RegisterForm />
      </section>
    </main>
  )
}
