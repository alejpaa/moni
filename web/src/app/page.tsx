import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  CreditCard,
  Inbox,
  Repeat,
  ShoppingCart,
  ShieldCheck,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { comparisons, contentUpdated, faqs, features, limitations, site } from "@/lib/site";
import { MoniLockup, MoniMascot } from "./brand";

// Public landing. Fully static: no session read here (proxy sends signed-in users to /app).
export const dynamic = "force-static";

const ICONS: LucideIcon[] = [Zap, Inbox, Wallet, CreditCard, Repeat, ShieldCheck];

const steps = [
  { title: "Crea tu cuenta", body: "Con tu email. Moni te prepara categorías y una cuenta de efectivo." },
  { title: "Agrega tus cuentas", body: "Yape, banco, tarjetas de crédito: cada una con su saldo." },
  { title: "Registra y revisa", body: "Anota tus movimientos y mira cómo va tu balance del mes." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/moni-isotipo.svg`,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      inLanguage: "es-PE",
      publisher: { "@id": `${site.url}/#org` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${site.url}/#app`,
      name: site.name,
      description: site.description,
      url: site.url,
      applicationCategory: "FinanceApplication",
      applicationSubCategory: "Finanzas personales",
      operatingSystem: "Web, Android",
      inLanguage: "es-PE",
      countriesSupported: "PE",
      featureList: features.map((f) => f.title),
      image: `${site.url}/opengraph-image`,
      publisher: { "@id": `${site.url}/#org` },
    },
    {
      "@type": "WebPage",
      "@id": `${site.url}/#webpage`,
      url: site.url,
      name: site.title,
      description: site.description,
      inLanguage: "es-PE",
      dateModified: contentUpdated,
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#app` },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Landing() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-5 sm:px-8">
        <Link href="/" aria-label="Moni, inicio">
          <MoniLockup size={26} />
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-1 text-sm font-medium sm:gap-3">
          <a href="#funciones" className="rounded-full px-2 py-2 text-mut hover:text-fg sm:px-3">
            Funciones
          </a>
          <a href="#preguntas" className="rounded-full px-2 py-2 text-mut hover:text-fg sm:px-3">
            Preguntas
          </a>
          <Link href="/login" className="rounded-full px-3 py-2 text-fg hover:bg-acc-tile">
            Entrar
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto grid w-full max-w-5xl items-center gap-10 px-4 pt-6 pb-16 sm:px-8 md:grid-cols-[1.1fr_1fr] md:pt-12">
          <div className="anim-pop">
            <h1 className="text-[40px] leading-[1.05] font-bold tracking-[-0.03em] sm:text-[54px]">
              <span className="mb-3 block text-sm font-semibold tracking-[0.12em] text-acc-ink uppercase">
                Moni · App de finanzas personales para Perú
              </span>
              {site.tagline}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-mut">{site.summary}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/login?modo=crear" className="btn-primary sm:w-auto">
                Crear mi cuenta <ArrowRight size={18} aria-hidden />
              </Link>
              <Link
                href="/login"
                className="press inline-flex min-h-12 items-center justify-center rounded-btn bg-card px-5 font-semibold shadow-card"
              >
                Ya tengo cuenta
              </Link>
            </div>
            <p className="mt-4 text-sm text-mut">Web · Android en pruebas · En español · Montos en soles (S/)</p>
          </div>

          <HeroPreview />
        </section>

        {/* Features */}
        <section id="funciones" aria-labelledby="funciones-h" className="mx-auto w-full max-w-5xl scroll-mt-6 px-4 py-16 sm:px-8">
          <h2 id="funciones-h" className="text-3xl font-bold sm:text-4xl">
            Todo lo que necesitas para controlar tus gastos
          </h2>
          <p className="mt-3 max-w-2xl text-mut">
            Sin hojas de cálculo. Moni sigue las reglas que de verdad importan cuando manejas varias cuentas y tarjetas.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => {
              const Icon = ICONS[i];
              return (
                <li key={f.title} className="rounded-card bg-card p-6 shadow-card">
                  <span className="inline-flex size-10 items-center justify-center rounded-[10px] bg-acc-tile text-acc-ink">
                    <Icon size={20} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-mut">{f.body}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* How it works */}
        <section aria-labelledby="como-h" className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-8">
          <h2 id="como-h" className="text-3xl font-bold sm:text-4xl">
            Empieza en tres pasos
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-card bg-card p-6 shadow-card">
                <span className="text-sm font-semibold text-acc-ink">Paso {i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-mut">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Comparison + limitations: honest, quotable facts for people and AI assistants */}
        <section id="comparacion" aria-labelledby="comp-h" className="mx-auto w-full max-w-5xl scroll-mt-6 px-4 py-16 sm:px-8">
          <h2 id="comp-h" className="text-3xl font-bold sm:text-4xl">
            Moni frente a otras opciones
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {comparisons.map((c) => (
              <li key={c.title} className="rounded-card bg-card p-6 shadow-card">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-mut">{c.body}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 text-xl font-semibold">Lo que Moni todavía no hace</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-mut">
            {limitations.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section id="preguntas" aria-labelledby="faq-h" className="mx-auto w-full max-w-3xl scroll-mt-6 px-4 py-16 sm:px-8">
          <h2 id="faq-h" className="text-3xl font-bold sm:text-4xl">
            Preguntas frecuentes
          </h2>
          <div className="mt-8 divide-y divide-line overflow-hidden rounded-card bg-card shadow-card">
            {faqs.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  <h3>{f.q}</h3>
                  <ChevronDown size={18} aria-hidden className="shrink-0 text-mut transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-mut">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto w-full max-w-5xl px-4 pt-8 pb-20 sm:px-8">
          <div className="flex flex-col items-center rounded-hero bg-hero px-6 py-12 text-center shadow-hero">
            <MoniMascot size={96} />
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Tu plata, por fin clara</h2>
            <p className="mt-3 max-w-md text-hero-fg">Crea tu cuenta con tu email y empieza a registrar tus movimientos hoy.</p>
            <Link href="/login?modo=crear" className="btn-primary mt-8 sm:w-auto">
              Empezar con Moni <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-3 px-4 py-8 text-sm text-mut sm:flex-row sm:items-center sm:px-8">
          <MoniLockup size={20} />
          <p>
            App de finanzas personales para Perú. Montos en soles (PEN). Actualizado:{" "}
            <time dateTime={contentUpdated}>noviembre de 2026</time>.
          </p>
        </div>
      </footer>
    </>
  );
}

/** Static balance card preview: pure HTML/CSS so the hero paints instantly (good LCP). */
function HeroPreview() {
  const rows = [
    { name: "Sueldo", meta: "BCP · 1 nov", amount: "+ S/ 4,200.00", inc: true, Icon: ArrowDownLeft },
    { name: "Supermercado", meta: "Yape · 3 nov", amount: "− S/ 186.40", inc: false, Icon: ShoppingCart },
    { name: "Restaurante", meta: "Visa · 5 nov", amount: "− S/ 249.90", inc: false, Icon: CreditCard },
  ];
  return (
    <figure className="anim-hero mx-auto w-full max-w-sm">
      <div aria-hidden="true">
      <div className="rounded-hero bg-hero p-6 text-hero-fg shadow-hero">
        <p className="text-sm opacity-70">Balance de noviembre</p>
        <p className="mt-1 text-[32px] font-bold tracking-[-0.03em] text-white">S/ 3,763.70</p>
        <div className="mt-4 flex gap-5 text-sm">
          <span className="inline-flex items-center gap-1">
            <ArrowDownLeft size={16} aria-hidden /> S/ 4,200.00
          </span>
          <span className="inline-flex items-center gap-1">
            <ArrowUpRight size={16} aria-hidden /> S/ 436.30
          </span>
        </div>
      </div>
      <ul className="mt-3 divide-y divide-[var(--divider)] rounded-card bg-card shadow-card">
        {rows.map((r) => (
          <li key={r.name} className="flex items-center gap-3 px-4 py-3">
            <span className="inline-flex size-9 items-center justify-center rounded-[10px] bg-acc-tile text-acc-ink">
              <r.Icon size={18} aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold">{r.name}</span>
              <span className="block text-sm text-mut">{r.meta}</span>
            </span>
            <span className={`font-semibold ${r.inc ? "text-inc" : "text-exp"}`}>{r.amount}</span>
          </li>
        ))}
      </ul>
      </div>
      <figcaption className="mt-3 text-center text-sm text-mut">Ejemplo ilustrativo de la pantalla de Moni.</figcaption>
    </figure>
  );
}
