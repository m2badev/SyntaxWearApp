// RegisterForm/index.tsx
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
// Importa o schema de validação pelo novo nome do arquivo
import { registerSchema, type RegisterFormData } from "./register-form.schema";

const inputClassName =
  "w-full rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent-light)]";

export const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    // Integra o schema Zod ao React Hook Form
    resolver: zodResolver(registerSchema),
    // Valida senhas diferentes assim que o usuário altera os campos
    mode: "onChange",
  });

  const onSubmit = (data: RegisterFormData) => {
    // Exibe apenas os dados validados nesta etapa
    console.log(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-5 md:grid-cols-2"
    >
      <div className="md:col-span-2">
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
          <span className="mt-1 block text-sm text-[var(--color-error)]">
            {errors.email.message}
          </span>
        )}
      </div>

      <div>
        <label
          htmlFor="firstName"
          className="mb-2 block text-sm font-medium text-zinc-800"
        >
          Primeiro nome
        </label>
        <input
          id="firstName"
          {...register("firstName")}
          placeholder="Primeiro nome"
          className={inputClassName}
        />
        {errors.firstName && (
          <span className="mt-1 block text-sm text-[var(--color-error)]">
            {errors.firstName.message}
          </span>
        )}
      </div>

      <div>
        <label
          htmlFor="fullLastName"
          className="mb-2 block text-sm font-medium text-zinc-800"
        >
          Sobrenome completo
        </label>
        <input
          id="fullLastName"
          {...register("fullLastName")}
          placeholder="Sobrenome completo"
          className={inputClassName}
        />
        {errors.fullLastName && (
          <span className="mt-1 block text-sm text-[var(--color-error)]">
            {errors.fullLastName.message}
          </span>
        )}
      </div>

      <div>
        <label
          htmlFor="birthDate"
          className="mb-2 block text-sm font-medium text-zinc-800"
        >
          Data de nascimento
        </label>
        <input
          id="birthDate"
          {...register("birthDate")}
          type="text"
          inputMode="numeric"
          maxLength={10}
          placeholder="DD/MM/AAAA"
          // Formata automaticamente a data em dia/mês/ano
          onChange={(event) => {
            const digits = event.target.value.replace(/\D/g, "").slice(0, 8);
            const formatted = digits
              .replace(/^(\d{2})(\d)/, "$1/$2")
              .replace(/^(\d{2})\/(\d{2})(\d)/, "$1/$2/$3");

            setValue("birthDate", formatted, { shouldValidate: true });
          }}
          className={inputClassName}
        />
        {errors.birthDate && (
          <span className="mt-1 block text-sm text-[var(--color-error)]">
            {errors.birthDate.message}
          </span>
        )}
      </div>

      <div>
        <label
          htmlFor="cpf"
          className="mb-2 block text-sm font-medium text-zinc-800"
        >
          CPF
        </label>
        <input
          id="cpf"
          {...register("cpf")}
          placeholder="000.000.000-00"
          className={inputClassName}
        />
        {errors.cpf && (
          <span className="mt-1 block text-sm text-[var(--color-error)]">
            {errors.cpf.message}
          </span>
        )}
      </div>

      <div className="md:col-span-2">
        <label
          htmlFor="phone"
          className="mb-2 block text-sm font-medium text-zinc-800"
        >
          Telefone
        </label>
        <input
          id="phone"
          {...register("phone")}
          placeholder="(11) 99999-9999"
          className={inputClassName}
        />
        {errors.phone && (
          <span className="mt-1 block text-sm text-[var(--color-error)]">
            {errors.phone.message}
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
          placeholder="Mínimo 8 caracteres"
          className={inputClassName}
        />
        {errors.password && (
          <span className="mt-1 block text-sm text-[var(--color-error)]">
            {errors.password.message}
          </span>
        )}
      </div>

      <div>
        <label
          htmlFor="confirmPassword"
          className="mb-2 block text-sm font-medium text-zinc-800"
        >
          Confirmar senha
        </label>
        <input
          id="confirmPassword"
          {...register("confirmPassword")}
          type="password"
          placeholder="Repita a senha"
          className={inputClassName}
        />
        {errors.confirmPassword && (
          // Informa usuários e tecnologias assistivas quando as senhas forem diferentes
          <span
            role="alert"
            aria-live="polite"
            className="mt-1 block text-sm text-[var(--color-error)]"
          >
            {errors.confirmPassword.message}
          </span>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="md:col-span-2 mt-1 w-full cursor-pointer rounded-lg bg-[var(--color-accent)] px-4 py-3 font-semibold uppercase text-white transition hover:bg-[var(--color-accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Cadastrando..." : "Cadastrar"}
      </button>
      
    </form>
  );
};

// End of RegisterForm/index.tsx
