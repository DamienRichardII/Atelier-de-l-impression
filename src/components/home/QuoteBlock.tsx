import { Mail, MessageCircle } from "lucide-react";
import { site } from "@/config/site";

const subject = encodeURIComponent("Demande de devis");
const body = encodeURIComponent("Bonjour,\n\nJe souhaite un devis pour :\n- Produit(s) :\n- Quantité :\n- Personnalisation (logo, texte) :\n- Date souhaitée :\n\nMon nom et mon téléphone :\n");
const wa = `${site.whatsapp.url}?text=${encodeURIComponent("Bonjour, je souhaite un devis.")}`;

/** Bloc « Devis » bien visible dès la première page : demande par WhatsApp ou par mail. */
export function QuoteBlock() {
  return (
    <section className="bg-white px-4 pb-14 sm:px-6 sm:pb-16" aria-labelledby="devis">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl bg-black p-8 text-white sm:flex-row sm:items-center sm:p-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Devis gratuit</p>
          <h2 id="devis" className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Un projet ? Demandez votre devis</h2>
          <p className="mt-2 text-white/70">Réponse rapide, par WhatsApp ou par mail.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold uppercase tracking-wider text-black transition hover:bg-white/90">
            <MessageCircle size={16} /> Devis par WhatsApp
          </a>
          <a href={`mailto:${site.email}?subject=${subject}&body=${body}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/40 px-6 text-sm font-semibold uppercase tracking-wider text-white transition hover:border-white">
            <Mail size={16} /> Devis par mail
          </a>
        </div>
      </div>
    </section>
  );
}
