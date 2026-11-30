export const phpFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

export function formatPHP(amountPHP: number): string {
  return phpFormatter.format(amountPHP);
}
