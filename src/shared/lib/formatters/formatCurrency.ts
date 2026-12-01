type FormatCurrencyOptions = {
  currency?: string;
  locale?: string;
};

export const formatCurrency = (
  amount: number | null | undefined,
  { currency = "USD", locale = "ru-RU" }: FormatCurrencyOptions = {},
) => {
  if (amount == null) return null;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
};
