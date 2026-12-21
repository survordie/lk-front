/** Форматирование денег: храним копейки, показываем рубли. */

const rub = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatMoney(kopecks: number): string {
  return rub.format(kopecks / 100)
}

/** Сумма позиции или «Уточняется», если позиция ещё не подобрана. */
export function formatLineTotal(lineTotalKopecks: number | null): string {
  return lineTotalKopecks === null ? 'Уточняется' : formatMoney(lineTotalKopecks)
}