// src/utils/isValidCPF.ts
export function isValidCPF(cpf: string): boolean {
  // Remove caracteres que não sejam números
  const digits = cpf.replace(/\D/g, '')

  if (digits.length !== 11 || /^([0-9])\1{10}$/.test(digits)) {
    return false
  }

  // Calcula um dígito verificador a partir dos 9 ou 10 primeiros dígitos
  const calculateCheckDigit = (value: string, factor: number): number => {
    const sum = value
      .split('')
      .reduce((total, digit) => total + Number(digit) * factor--, 0)

    const remainder = sum % 11
    return remainder < 2 ? 0 : 11 - remainder
  }

  const firstNineDigits = digits.slice(0, 9)
  const expectedFirstDigit = calculateCheckDigit(firstNineDigits, 10)
  const firstTenDigits = digits.slice(0, 10)
  const expectedSecondDigit = calculateCheckDigit(firstTenDigits, 11)

  return (
    expectedFirstDigit === Number(digits[9]) &&
    expectedSecondDigit === Number(digits[10])
  )
}

// End of isValidCPF.ts
