//
// Implementa a chamada para a utilização do Formulário de Cadastramento
//
import { createFileRoute } from "@tanstack/react-router";
import { Logo } from "../../components/Logo";
import { RegisterForm } from "../../components/RegisterForm";
import { Separator } from "../../components/Separator";
import GoogleIcon from "@/assets/images/icons/google-icon.png";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/sign-up")({
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: 'Realize agora seu cadastro na SyntaxWear!'}
    ]
  })
});

function RouteComponent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 px-4 py-10">
      <section className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg sm:p-8">
        <div>
          <Logo />

          <p className="text-center text-sm text-zinc-600 md:col-span-2">
            <hr className="mt-2 mb-3"></hr>
          </p>

          <h3 className="mb-6 text-center text-1xl font-semibold text-zinc-500">
            CRIAR CONTA
          </h3>

          <RegisterForm />

          <Separator />

          <button className="w-full flex items-center justify-center gap-2 rounded-md border border-zinc-300 bg-white py-2 px-4 text-zinc-700 hover:bg-zinc-100 cursor-pointer transition focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2">
            <img src={GoogleIcon} alt="Ícone do Google" className="w-5" />
            Continuar com sua conta Google
          </button>

          <p className="text-center mt-3 text-sm text-zinc-600 md:col-span-2">
            Já tem conta?{" "}
            <Link
              to="/sign-in"
              className="font-semibold text-[var(--color-accent)] hover:underline"
            >
              ENTRAR
            </Link>
            <hr className="mt-3"></hr>
          </p>
        </div>
      </section>
    </main>
  );
}
