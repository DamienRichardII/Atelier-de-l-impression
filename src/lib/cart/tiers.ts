/** Tarifs dégressifs au m² (€ HT, aucun ajout de TVA — décision client). Source unique, utilisée par l'affichage ET le calcul serveur. */
export const TIERED: Record<string, { from: number; label: string; cents: number }[]> = {
  "adhesif-monomere": [
    { from: 1, label: "1 à 4 m²", cents: 2900 },
    { from: 5, label: "5 à 9 m²", cents: 2500 },
    { from: 10, label: "10 à 19 m²", cents: 2200 },
    { from: 20, label: "20 à 49 m²", cents: 1900 },
    { from: 50, label: "50 m² et +", cents: 1700 },
  ],
};
/** Prix unitaire (centimes) selon la quantité, ou null si le produit n'a pas de paliers. */
export function tierCents(productId: string, qty: number): number | null {
  const t = TIERED[productId];
  if (!t) return null;
  let c = t[0].cents;
  for (const r of t) if (qty >= r.from) c = r.cents;
  return c;
}
