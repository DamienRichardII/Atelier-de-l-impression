"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, Loader2, ShoppingBag, Upload } from "lucide-react";
import { cart } from "@/lib/cart/store";
import { eur, usePrices } from "@/lib/cart/usePrices";

const ID = "planche-dtf";
const SIZE = "30 × 100 cm";
const OK = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];

async function thumb(file: File, size = 160): Promise<string | null> {
  try {
    const url = URL.createObjectURL(file);
    const img = new Image(); img.src = url; await img.decode();
    const r = size / Math.max(img.width, img.height);
    const c = document.createElement("canvas"); c.width = Math.round(img.width * r) || size; c.height = Math.round(img.height * r) || size;
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    return c.toDataURL("image/webp", 0.7);
  } catch { return null; }
}

/** Commande en ligne des planches DTF : fichier du client + quantité → panier → paiement SumUp (prix lu en base côté serveur). */
export function PlancheDtfOrder() {
  const { ready, enabled, prices } = usePrices();
  const unit = prices[ID] ?? 0;
  const [file, setFile] = useState<File | null>(null);
  const [qty, setQty] = useState(1);
  const [state, setState] = useState<"idle" | "busy" | "added" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function add() {
    if (!file) { setState("error"); setMsg("Ajoutez votre fichier (PNG, JPG, WEBP ou SVG)."); return; }
    setState("busy"); setMsg("");
    try {
      const form = new FormData();
      form.append("logo_planche", file, file.name);
      const res = await fetch("/api/cart/assets", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Envoi du fichier impossible.");
      cart.add({ productId: ID, productName: "Planche d'impression DTF", color: "Planche DTF", sizes: { [SIZE]: qty }, assetsId: data.assetsId, thumb: await thumb(file), hasLogo: true, sides: 1 });
      setState("added");
    } catch (e) { setState("error"); setMsg((e as Error).message); }
  }

  const available = ready && enabled && unit > 0;
  return (
    <div className="flex w-full flex-col gap-4 sm:w-80">
      <p className="text-4xl font-semibold">{eur(available ? unit : 1500)} <span className="text-base font-normal text-white/60">la planche</span></p>
      {ready && !available ? (
        <p className="text-sm text-white/70">La commande en ligne sera disponible très prochainement. <Link href="/contact" className="underline">Contactez l&apos;atelier</Link>.</p>
      ) : (
        <>
          <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-white/30 px-4 text-sm hover:border-white">
            <Upload size={16} className="shrink-0" />
            <span className="truncate">{file ? file.name : "Ajouter mon fichier d'impression"}</span>
            <input type="file" accept={OK.join(",")} className="sr-only"
              onChange={(e) => { const f = e.target.files?.[0] ?? null; if (f && !OK.includes(f.type)) { setFile(null); setState("error"); setMsg("Format non accepté (PNG, JPG, WEBP ou SVG)."); } else { setFile(f); setState("idle"); setMsg(""); } }} />
          </label>
          <div className="flex items-center gap-3 text-sm">
            <span>Quantité</span>
            <input type="number" min={1} max={1000} inputMode="numeric" value={qty} aria-label="Quantité"
              onChange={(e) => setQty(Math.max(1, Math.min(1000, Number(e.target.value) || 1)))}
              className="h-12 w-24 rounded-xl border border-white/30 bg-transparent text-center outline-none focus:border-white" />
            {available && <span className="ml-auto font-semibold">{eur(unit * qty)}</span>}
          </div>
          {state === "error" && <p role="alert" className="text-sm font-medium underline">{msg}</p>}
          <button onClick={add} disabled={state === "busy" || !ready}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-7 text-sm font-semibold uppercase tracking-wider text-black transition hover:bg-white/90 disabled:opacity-60">
            {state === "busy" ? <Loader2 className="animate-spin" size={16} /> : <ShoppingBag size={16} />} Ajouter au panier
          </button>
          {state === "added" && <Link href="/panier" className="inline-flex items-center gap-2 text-sm underline"><Check size={16} /> Ajouté — voir le panier et payer</Link>}
          <p className="text-xs text-white/50">Retrait à l&apos;atelier, Aulnay-sous-Bois. Paiement sécurisé.</p>
        </>
      )}
    </div>
  );
}
