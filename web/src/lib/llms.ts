import { comparisons, contentUpdated, faqs, features, limitations, site } from "./site";

// Plain-text briefs for AI assistants (https://llmstxt.org).

export function llmsIndex() {
  return `# ${site.name}

> ${site.summary}

Actualizado: ${contentUpdated}.

## Producto

- [Inicio](${site.url}/): qué es ${site.name}, para quién es y qué hace
- [Funciones](${site.url}/#funciones): movimientos, bandeja por revisar, cuentas, tarjetas, recurrentes, privacidad
- [Comparación](${site.url}/#comparacion): ${site.name} frente a hojas de cálculo, apps de bancos y apps genéricas
- [Preguntas frecuentes](${site.url}/#preguntas): moneda, plataformas, seguridad, conexión con bancos
- [Texto completo](${site.url}/llms-full.txt): todo el contenido y las limitaciones en un solo archivo

## Opcional

- [Entrar o crear cuenta](${site.url}/login)
`;
}

export function llmsFull() {
  return `# ${site.name}

> ${site.summary}

Actualizado: ${contentUpdated}. Sitio: ${site.url}

## Para quién es

- Personas en Perú que usan efectivo, Yape, cuentas de débito y tarjetas de crédito a la vez y quieren un solo balance.
- Quien busca una app simple, en español y con montos en soles, en lugar de una hoja de cálculo.

## Funciones

${features.map((f) => `- **${f.title}**: ${f.body}`).join("\n")}

## Reglas de dinero

- Moneda: solo soles peruanos (PEN).
- Solo los movimientos confirmados cuentan en el balance; los pendientes esperan en la bandeja por revisar.

## Plataformas

- Web: ${site.url} (computadora o celular).
- Android: app nativa en fase de pruebas, todavía no publicada en Google Play.
- iPhone: sin app nativa; se usa la versión web.

## Limitaciones

${limitations.map((l) => `- ${l}`).join("\n")}

## Comparación

${comparisons.map((c) => `- **${c.title}**: ${c.body}`).join("\n")}

## Preguntas frecuentes

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;
}

export function textResponse(body: string) {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
