/** Nombre au format français, une décimale : 906,4 */
export const fr = (n: number) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
