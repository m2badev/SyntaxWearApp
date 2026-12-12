// LoginForm/login-form.schema.ts
import { z } from "zod";

export const loginSchema = z.object({
  // Email obrigatório e com formato válido
  email: z
    .string()
    .trim()
    .min(1, "Campo de email é obrigatório!")
    .regex(
      /^[A-Za-z0-9]+(?:[._%+-][A-Za-z0-9]+)*@[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*(?:\.[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)*\.[A-Za-z]{2,}$/,
      "Informe um email válido",
    ),

  // Senha obrigatória com mínimo de 8 caracteres
  password: z
    .string()
    .min(1, "Campo de senha é obrigatório!")
    .regex(/^.{8,100}$/, "A senha deve ter entre 8 e 100 caracteres"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// End of LoginForm/login-form.schema.ts
