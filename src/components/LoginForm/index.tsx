// LoginForm/index.tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
// Importa o schema de validação pelo novo nome do arquivo
import { loginSchema, type LoginFormData } from "./login-form.schema";
import { Separator } from "../../components/Separator";
import GoogleIcon from "@/assets/images/icons/google-icon.png";


const inputClassName =
  "w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent-light)]";

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    // Integra o schema Zod ao React Hook Form
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const onSubmit = (data: LoginFormData) => {
    // Exibe apenas os dados validados nesta etapa
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-zinc-800"
        >
          Email
        </label>
        <input
          id="email"
          {...register("email")}
          type="email"
          placeholder="nome@email.com"
          className={inputClassName}
        />
        {errors.email && (
          <span className="mt-1 block text-sm text-(--color-error)">
            {errors.email.message}
          </span>
        )}
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-zinc-800"
        >
          Senha
        </label>
        <input
          id="password"
          {...register("password")}
          type="password"
          placeholder="Digite sua senha"
          className={inputClassName}
        />
        {errors.password && (
          <span className="mt-1 block text-sm text-(--color-error)">
            {errors.password.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 w-full cursor-pointer rounded-lg bg-(--color-accent) px-4 py-3 font-semibold uppercase text-white transition hover:bg-(--color-accent-hover) disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Entrando..." : "Entrar"}
      </button>

      <Separator />

      <button className="w-full flex items-center justify-center gap-1 rounded-md border border-zinc-300 bg-white py-1 px-3 text-zinc-700 hover:bg-zinc-100 cursor-pointer transition focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-2">
        <img src={GoogleIcon} alt="Ícone do Google" className="w-5" />
        Acesse com a sua conta Google
      </button>

      <p className="text-center text-sm text-zinc-600">
        Ainda não tem conta?{" "}
        <Link
          to="/sign-up"
          className="font-medium text-(--color-accent) hover:underline"
        >
          Cadastre-se!
        </Link>
      </p>
    </form>
  );
};

// End of LoginForm/index.tsx
