import { createFileRoute } from "@tanstack/react-router";
import { LoginForm } from "../../components/LoginForm";

export const Route = createFileRoute("/_auth/sign-in")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg sm:p-8">
        <h1 className="mb-6 text-center text-2xl font-bold text-zinc-900">Entrar</h1>
        <LoginForm />
      </section>
    </main>
  );
}
