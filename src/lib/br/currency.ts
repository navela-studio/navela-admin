const MAX_CENTS = 99_999_999_99;

function onlyDigits(value: string) {
  return value.replace(/\D/g, "");
}

export function centsFromDigits(value: string) {
  const digits = onlyDigits(value).replace(/^0+(?=\d)/, "");
  if (!digits) return 0;
  const cents = Number(digits);
  if (!Number.isFinite(cents)) return 0;
  return Math.min(cents, MAX_CENTS);
}

export function maskMoneyInput(cents: number, locale: string, currency = "BRL") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(cents / 100);
}
