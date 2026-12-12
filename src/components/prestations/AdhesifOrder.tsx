"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, Loader2, ShoppingBag, Upload } from "lucide-react";
import { cart } from "@/lib/cart/store";
import { TIERED, tierCents } from "@/lib/cart/tiers";
import { eur, usePrices } from "@/lib/cart/usePrices";

const ID = "adhesif-monomere";
const OK = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
const eurHT = (c: number) => `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 }).format(c / 100)} €`;

/** Adhésif monomère mat : tableau dégressif + commande en ligne (fichier + m² → panier → SumUp). Prix recalculé côté serveur. */
export function AdhesifOrder() {
  const { ready, enabled, prices } = usePrices();
  const available = ready && enabled && (prices[ID] ?? 0) > 0;
  const [file, setFile] = useState<File | null>(null);
  const [m2, setM2] = useState(1);
  const [state, setState] = useState<"idle" | "busy" | "added" | "error">("idle");
  const [msg, setMsg] = useState("");
  const unit = tierCents(ID, m2) ?? 0;

  async function add() {
    if (!file) { setState("error"); setMsg("Ajoutez votre fichier d'impression (PNG, JPG, WEBP ou SVG)."); return; }
    setState("busy"); setMsg("");
    try {
      const form = new FormData();
      form.append("logo_adhesif", file, file.name);
      const res = await fetch("/api/cart/assets", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Envoi du fichier impossible.");
      cart.add({ productId: ID, productName: "Adhésif monomère imprimé, lamination mate", color: "Lamination mate", sizes: { "m²": m2 }, assetsId: data.assetsId, thumb: null, hasLogo: true, sides: 1 });
      setState("added");
    } catch (e) { setState("error"); setMsg((e as Error).message); }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <p className="eyebrow">Impression grand format</p>
        <h2 id="adhesif" className="mt-3 text-3xl font-semibold tracking-tight">Adhésif imprimé avec lamination</h2>
        <p className="mt-3 text-muted">Adhésif monomère imprimé et protégé par une lamination mate. Impression et lamination comprises, sans pose.</p>
        <table className="mt-6 w-full text-sm">
          <caption className="sr-only">Tarifs de l&apos;adhésif monomère, lamination mate, en euros HT par m²</caption>
          <thead><tr className="border-b border-line text-left text-muted"><th scope="col" className="py-3 font-medium">Quantité</th><th scope="col" className="py-3 text-right font-medium">Monomère mat</th></tr></thead>
          <tbody>
            {TIERED[ID].map((t) => (
              <tr key={t.label} className="border-b border-line"><td className="py-3">{t.label}</td><td className="py-3 text-right font-semibold">{eurHT(t.cents)}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs text-muted">Tarifs HT au m². Minimum de commande : 15 € HT.</p>
      </div>

      <div className="flex flex-col gap-4 rounded-2xl bg-mist p-6">
        <p className="text-lg font-semibold">Commander en ligne</p>
        {ready && !available ? (
          <p className="text-sm text-muted">La commande en ligne sera disponible très prochainement.</p>
        ) : (
          <>
            <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-line bg-white px-4 text-sm hover:border-black">
              <Upload size={16} className="shrink-0" />
              <span className="truncate">{file ? file.name : "Ajouter mon fichier d'impression"}</span>
              <input type="file" accept={OK.join(",")} className="sr-only"
                onChange={(e) => { const f = e.target.files?.[0] ?? null; if (f && !OK.includes(f.type)) { setFile(null); setState("error"); setMsg("Format non accepté (PNG, JPG, WEBP ou SVG)."); } else { setFile(f); setState("idle"); setMsg(""); } }} />
            </label>
            <label className="flex items-center gap-3 text-sm">Surface (m²)
              <input type="number" min={1} max={1000} inputMode="numeric" value={m2} aria-label="Surface en m²"
                onChange={(e) => setM2(Math.max(1, Math.min(1000, Math.round(Number(e.target.value)) || 1)))}
                className="h-12 w-28 rounded-xl border border-line bg-white text-center outline-none focus:border-black" />
            </label>
            <p className="text-sm text-muted">{eurHT(unit)} HT le m² · <strong className="text-base text-black">{eur(unit * m2)}</strong> au total</p>
            {state === "error" && <p role="alert" className="text-sm font-medium underline">{msg}</p>}
            <button onClick={add} disabled={state === "busy" || !ready} className="btn btn-dark disabled:opacity-60">
              {state === "busy" ? <Loader2 className="animate-spin" size={16} /> : <ShoppingBag size={16} />} Ajouter au panier
            </button>
            {state === "added" && <Link href="/panier" className="inline-flex items-center gap-2 text-sm underline"><Check size={16} /> Ajouté — voir le panier et payer</Link>}
            <p className="text-xs text-muted">Retrait à l&apos;atelier, Aulnay-sous-Bois. Paiement sécurisé par SumUp.</p>
          </>
        )}
      </div>
    </div>
  );
}
