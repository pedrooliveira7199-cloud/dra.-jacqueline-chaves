import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/site/Logo";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Política de Privacidade — Dra. Jacqueline Chaves Odontologia" },
      { name: "description", content: "Política de Privacidade da clínica Dra. Jacqueline Chaves Odontologia." },
      { property: "og:title", content: "Política de Privacidade — Dra. Jacqueline Chaves Odontologia" },
      { property: "og:description", content: "Política de Privacidade da clínica Dra. Jacqueline Chaves Odontologia." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/privacidade" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacidade" }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-16">
      <Link to="/" aria-label="Voltar ao início"><Logo /></Link>
      <h1 className="mt-16 font-display text-5xl text-foreground">Política de Privacidade</h1>
      {/* [CONFIRMAR] Texto da política a ser fornecido pela clínica. */}
      <p className="mt-8 text-muted-foreground">
        Este site não coleta dados pessoais por formulários. O contato é feito diretamente pelo WhatsApp,
        e-mail ou telefone da clínica. O texto completo da Política de Privacidade será publicado em breve.
      </p>
      <Link to="/" className="mt-10 inline-block text-sm font-semibold text-magenta">← Voltar ao site</Link>
    </main>
  );
}
