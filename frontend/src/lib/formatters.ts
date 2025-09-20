export function formatCurrency(amountCents: number, currency = 'USD') {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2
  }).format(amountCents / 100)
}

export function formatPercentage(value: number, fractionDigits = 1) {
  return `${value.toFixed(fractionDigits)}%`
}

export function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(iso))
}
