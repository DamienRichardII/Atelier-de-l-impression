import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, FileText, Headset, Store } from "lucide-react";
import { PageHero, CtaBand } from "@/components/PageHero";
import { services, techniques } from "@/config/prestations";
import { getCovers } from "@/lib/content/data";
import { site } from "@/config/site";

export const metadata: Metadata = {
  alternates: { canonical: "/prestations" },
  title: "Nos prestations",
  description: "Impression et personnalisation à Aulnay-sous-Bois : textile, objets publicitaires, bagagerie, supports de communication, cadeaux d'entreprise.",
};

const promises = [
  { icon: BadgeCheck, title: "Qualité professionnelle", text: "Un rendu soigné, en atelier" },
  { icon: Headset, title: "Accompagnement personnalisé", text: "De la création au retrait" },
  { icon: Store, title: "Retrait à l'atelier", text: "Aulnay-sous-Bois" },
  { icon: FileText, title: "Commande en ligne", text: "Paiement sécurisé" },
];

const HERO = { title: "Nos prestations", text: "Des solutions d'impression, de personnalisation et de marquage adaptées à tous vos besoins." };

export default function Page() {
  return <Suspense fallback={<PageHero {...HERO} />}><Content /></Suspense>;
}

async function Content() {
  const covers = await getCovers();
  return (
    <>
      <PageHero {...HERO} image={covers.banniere} />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {promises.map(({ icon: Icon, title, text }) => (
            <li key={title} className="text-center">
              <Icon className="mx-auto" size={26} strokeWidth={1.5} />
              <p className="mt-3 text-sm font-semibold">{title}</p>
              <p className="mt-1 text-xs text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="rule mx-auto max-w-7xl" />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6" aria-labelledby="services">
        <div className="text-center">
          <p className="eyebrow">Nos services</p>
          <h2 id="services" className="mt-3 text-3xl font-semibold tracking-tight">Nos solutions de personnalisation</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted">Une large gamme de supports à personnaliser pour les particuliers, les associations et les entreprises.</p>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ key, title, text, icon: Icon, href }) => (
            <li key={title}>
              <Link href={href} className="card group flex h-full flex-col overflow-hidden transition hover:border-black">
                {covers[key]
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={covers[key]} alt="" loading="lazy" className="h-44 w-full object-cover sm:h-40" />
                  : <div className="grid h-36 place-items-center bg-mist"><Icon size={44} strokeWidth={1.25} /></div>}
                <div className="flex flex-1 items-end justify-between gap-4 p-5">
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-muted">{text}</p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition group-hover:bg-black group-hover:text-white"><ArrowRight size={15} /></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6" aria-labelledby="planches-dtf">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-black p-8 text-white sm:flex-row sm:items-center sm:p-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Également à la vente</p>
            <h2 id="planches-dtf" className="mt-3 text-3xl font-semibold tracking-tight">Planches d&apos;impression DTF</h2>
            <p className="mt-3 max-w-xl text-white/70">Planches DTF 30 cm × 1 m, prêtes à presser, disponibles directement à l&apos;atelier.</p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:items-end">
            <p className="text-4xl font-semibold">15 € <span className="text-base font-normal text-white/60">la planche</span></p>
            <a href={site.whatsapp.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-xl bg-white px-7 text-sm font-semibold uppercase tracking-wider text-black transition hover:bg-white/90">Commander sur WhatsApp</a>
          </div>
        </div>
      </section>

      <CtaBand title="Besoin d'un projet sur mesure ?" text="Décrivez-nous votre besoin, notre équipe vous accompagne de A à Z." />

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6" aria-labelledby="techniques">
        <div className="text-center">
          <p className="eyebrow">Nos techniques</p>
          <h2 id="techniques" className="mt-3 text-3xl font-semibold tracking-tight">Des techniques d'impression adaptées</h2>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {techniques.map(({ label, icon: Icon }) => (
            <li key={label} className="grid place-items-center gap-3 rounded-2xl bg-mist px-4 py-6 text-center">
              <Icon size={28} strokeWidth={1.4} />
              <span className="text-sm font-medium">{label}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
