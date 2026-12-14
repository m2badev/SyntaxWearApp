/*
Formats a number indo a Brazilian Real (BRL) currency string;
@param value The number to format;
@returns A string formatted as BRL currency (like "R$2.112,00");
*/
export const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value);
};


//