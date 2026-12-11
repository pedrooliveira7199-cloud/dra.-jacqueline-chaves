import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppButton } from "./Buttons";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#clinica", label: "A clínica" },
  { href: "#tratamentos", label: "Tratamentos" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled || open ? "border-b border-border bg-background/95 backdrop-blur-md" : "bg-transparent"}`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-10">
        <a href="#inicio" aria-label="Dra. Jacqueline Chaves — início" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-underline text-[0.82rem] font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">
          <WhatsAppButton className="min-h-11 px-6">Agendar uma avaliação</WhatsAppButton>
        </div>
        <button
          type="button"
          className="-mr-2 flex h-12 w-12 items-center justify-center text-foreground lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav
          id="menu-mobile"
          aria-label="Menu"
          className="flex h-[calc(100dvh-5rem)] flex-col bg-background px-6 pb-10 pt-6 lg:hidden"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href} className="border-b border-border">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-display text-2xl text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <WhatsAppButton className="mt-auto w-full">Agendar uma avaliação</WhatsAppButton>
        </nav>
      )}
    </header>
  );
}
