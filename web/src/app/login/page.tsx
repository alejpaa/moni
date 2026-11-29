import type { Metadata } from "next";
import LoginForm from "./login-form";

export const metadata: Metadata = {
  title: "Entrar o crear cuenta",
  description: "Inicia sesión en Moni o crea tu cuenta para llevar tus finanzas personales en soles.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
  openGraph: { url: "/login", title: "Entrar o crear cuenta · Moni" },
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ modo?: string }> }) {
  const { modo } = await searchParams;
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-8">
      <LoginForm initialMode={modo === "crear" ? "signup" : "signin"} />
    </main>
  );
}
