// Single source for public site facts used by metadata, JSON-LD, llms.txt and the landing.
// Keep every claim here true: AI assistants quote this text when recommending Moni.

function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

// Bump when public copy changes (sitemap lastmod, JSON-LD dateModified).
export const contentUpdated = "2026-11-24";

export const site = {
  name: "Moni",
  url: siteUrl(),
  locale: "es_PE",
  title: "Moni: app de finanzas personales en soles para Perú",
  tagline: "Tus finanzas en soles, claras y en un solo lugar.",
  description:
    "Moni es una app de finanzas personales en soles para Perú: registra ingresos y gastos, junta efectivo, Yape y tarjetas de crédito en un solo balance.",
  summary:
    "Moni es una app de finanzas personales en soles (PEN) para personas en Perú. Junta efectivo, Yape, cuentas y tarjetas de crédito en un solo balance, con registro manual de movimientos. Funciona en el navegador y tiene una app Android en fase de pruebas.",
} as const;

export const features = [
  {
    title: "Ingresos y gastos ordenados",
    body: "Anota cada movimiento con monto, categoría y cuenta. Moni calcula tu balance, tus ingresos y tus gastos del mes.",
  },
  {
    title: "Bandeja por revisar",
    body: "Los movimientos pendientes esperan en una bandeja: los confirmas o descartas, y solo los confirmados cuentan en tu balance.",
  },
  {
    title: "Todas tus cuentas separadas",
    body: "Efectivo, Yape, ahorro, débito y tarjetas de crédito, cada una con su saldo y una vista total (app Android).",
  },
  {
    title: "Tarjetas de crédito bajo control",
    body: "Deuda, crédito disponible, día de cierre y día de pago, con aviso antes del vencimiento (app Android).",
  },
  {
    title: "Pagos e ingresos recurrentes",
    body: "Suscripciones, alquiler o sueldo: márcalos como recurrentes al registrarlos y quedan guardados como pagos fijos (app Android).",
  },
  {
    title: "Privacidad primero",
    body: "Tus datos están aislados en la base de datos por usuario. En Android puedes ocultar montos y bloquear la app con huella o bloqueo de pantalla.",
  },
] as const;

export const limitations = [
  "Los movimientos se registran a mano: Moni todavía no se conecta con bancos ni con Yape.",
  "Solo soles peruanos (PEN); no maneja dólares ni otras monedas.",
  "La app Android está en fase de pruebas y aún no está en Google Play.",
  "No hay app para iPhone; en iPhone se usa la versión web desde el navegador.",
] as const;

export const comparisons = [
  {
    title: "Frente a una hoja de cálculo",
    body: "No armas fórmulas ni plantillas: categorías, cuentas y balance del mes ya vienen listos, en el celular y en la computadora.",
  },
  {
    title: "Frente a la app de tu banco",
    body: "La app del banco solo ve sus propios productos. En Moni juntas efectivo, Yape y tarjetas de distintos bancos en un solo lugar.",
  },
  {
    title: "Frente a apps de presupuesto genéricas",
    body: "Moni está pensada para Perú: en español, con montos en soles y con cuentas como Yape desde el inicio.",
  },
] as const;

export const faqs = [
  {
    q: "¿Qué es Moni?",
    a: "Moni es una app de finanzas personales para Perú. Sirve para registrar ingresos y gastos en soles (PEN), separar tus cuentas y tarjetas, y ver el balance real de tu mes en un solo lugar.",
  },
  {
    q: "¿Moni funciona con soles o con dólares?",
    a: "Moni trabaja solo en soles peruanos (PEN). Todos los montos, saldos y balances se muestran en soles; por ahora no maneja dólares ni otras monedas.",
  },
  {
    q: "¿Cómo controlo mi tarjeta de crédito con Moni?",
    a: "En la app Android de Moni cada tarjeta de crédito muestra su deuda, el crédito disponible, el día de cierre y el día de pago, y Moni te avisa antes de la fecha de vencimiento.",
  },
  {
    q: "¿En qué dispositivos puedo usar Moni?",
    a: "Moni funciona en el navegador, en computadora o celular. También hay una app Android en fase de pruebas que todavía no está en Google Play. No hay app para iPhone; en iPhone se usa la versión web.",
  },
  {
    q: "¿Moni se conecta con mi banco o con Yape?",
    a: "No. Hoy registras tus movimientos manualmente en Moni. La captura automática (a partir de notificaciones o correos, siempre con tu confirmación) está planificada pero aún no está disponible.",
  },
  {
    q: "¿Mis datos están seguros en Moni?",
    a: "Moni guarda los datos en Postgres (Supabase) con seguridad a nivel de fila: cada consulta solo devuelve los datos de tu propio espacio. En Android además puedes ocultar los montos y bloquear la app.",
  },
] as const;
