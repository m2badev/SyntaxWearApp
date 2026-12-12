// RegisterForm/register-form.schema.ts
import { z } from 'zod'
import { isValidCPF } from '../../utils/isValidCPF'

export const registerSchema = z
  .object({
    // Email obrigatório e em formato válido
    email: z
      .string()
      .trim()
      .min(1, 'Campo de email é obrigatório!')
      .regex(
        /^[A-Za-z0-9]+(?:[._%+-][A-Za-z0-9]+)*@[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*(?:\.[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*)*\.[A-Za-z]{2,}$/,
        'Informe um email válido'
      ),

    // Primeiro nome obrigatório
    firstName: z
      .string()
      .trim()
      .min(1, 'Campo de primeiro nome é obrigatório!')
      .max(50, 'O primeiro nome deve ter no máximo 50 caracteres')
      .regex(
        /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/,
        'Informe um primeiro nome válido'
      ),

    // Sobrenome completo obrigatório
    fullLastName: z
      .string()
      .trim()
      .min(1, 'Campo de sobrenome completo é obrigatório!')
      .max(100, 'O sobrenome completo deve ter no máximo 100 caracteres')
      .regex(
        /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/,
        'Informe um sobrenome completo válido'
      ),

    // Data de nascimento obrigatória no formato brasileiro dia/mês/ano
    birthDate: z
      .string()
      .trim()
      .min(1, 'Campo de data de nascimento é obrigatório!')
      .regex(/^\d{2}\/\d{2}\/\d{4}$/, 'Informe uma data no formato DD/MM/AAAA')
      .refine((value) => {
        const [day, month, year] = value.split('/').map(Number)
        const date = new Date(year, month - 1, day)

        // Comentário: garante dia, mês e ano reais, não apenas formato
        return date.getFullYear() === year
          && date.getMonth() === month - 1
          && date.getDate() === day
      }, 'Informe uma data de nascimento válida'),

    // CPF obrigatório e válido
    cpf: z
      .string()
      .trim()
      .min(1, 'Campo de CPF é obrigatório!')
      .regex(
        /^(?:\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/,
        'Informe um CPF válido'
      )
      .refine(isValidCPF, 'Informe um CPF válido'),

    // Número de telefone celular obrigatório e em formato válido
    phone: z
      .string()
      .min(1, 'Campo de telefone é obrigatório!')
      .regex(/^\(\d{2}\) \d{5}-\d{4}$/, 'Informe um telefone válido'),

    // Senha com mínimo de 8 caracteres
    password: z
      .string()
      .min(1, 'Campo de senha é obrigatório!')
      .regex(/^.{8,50}$/, 'A senha deve ter entre 8 e 50 caracteres'),

    // Confirmação com os mesmos limites da senha
    confirmPassword: z
      .string()
      .min(1, 'Campo de confirmação de senha é obrigatório!')
      .regex(/^.{8,50}$/, 'A confirmação deve ter entre 8 e 50 caracteres'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    // Confirmação precisa corresponder à senha
    message: 'As senhas não correspondem',
    path: ['confirmPassword'],
  })

export type RegisterFormData = z.infer<typeof registerSchema>

// End of RegisterForm/register-form.schema.ts