//
// Implementa a chamada para a utilização do Formulário de Login
//
import { createFileRoute } from "@tanstack/react-router";
import { LoginForm } from "../../components/LoginForm";
import { Logo } from "../../components/Logo";

export const Route = createFileRoute("/_auth/sign-in")({
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: 'Acesse sua conta na SyntaxWear.'}
    ]
  })
});

function RouteComponent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg sm:p-8">
        <Logo />
        <p className="text-center text-sm text-zinc-600 md:col-span-2">
          <hr className="mt-2 mb-3"></hr>
        </p>

        <h1 className="mb-6 text-center text-2xl font-bold text-zinc-900">
          Entrar
        </h1>

        <LoginForm />

        <p className="text-center mt-3 text-sm text-zinc-600 md:col-span-2">
          <hr></hr>
        </p>

      </section>
    </main>
  );
}
