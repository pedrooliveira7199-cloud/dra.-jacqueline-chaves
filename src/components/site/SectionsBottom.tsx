import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Instagram, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { fullAddress, mapsDirectionsUrl, site } from "@/lib/site";
import { WhatsAppButton, WhatsAppIcon } from "./Buttons";
import { Logo } from "./Logo";
import { Eyebrow, Reveal } from "./Reveal";

// Respostas só com dados confirmados. Perguntas sem resposta confirmada direcionam para a equipe.
const faqs = [
  {
    q: "Como funciona a primeira avaliação?",
    a: "Para agendar e tirar dúvidas sobre a primeira avaliação, fale com a nossa equipe pelo WhatsApp (11) 94352-5266.",
  },
  {
    q: "A clínica atende convênio?",
    a: "Trabalhamos com Omint, Mediservice, Careplus e Amil Dental. Consulte a cobertura do seu plano com a nossa equipe.",
  },
  {
    q: "Quais são as formas de pagamento?",
    a: "Fale com a nossa equipe pelo WhatsApp para conhecer as formas de pagamento disponíveis.",
  },
  { q: "Onde fica a clínica?", a: `${fullAddress}.` },
  {
    q: "Qual o horário de atendimento?",
    a: "Segunda a quinta, das 8h às 18h. Sexta, das 8h às 17h.",
  },
];

export function Faq() {
  return (
    <section id="duvidas" className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr] lg:gap-24 lg:px-10">
        <Reveal>
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <h2 className="mt-6 font-display text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl">
            Perguntas que recebemos com frequência.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <Accordion type="single" collapsible className="border-t border-border">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-border">
                <AccordionTrigger className="py-6 text-left font-display text-xl font-normal text-foreground hover:text-magenta hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

function InfoRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 border-b border-border py-5">
      <span className="mt-0.5 text-pink">{icon}</span>
      <div className="min-w-0">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">{label}</p>
        <div className="mt-1 text-foreground">{children}</div>
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contato" className="bg-neutral-soft py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div>
          <Reveal>
            <Eyebrow>Contato</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl">
              Seu próximo passo começa com uma conversa.
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-10">
            <InfoRow icon={<MapPin className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />} label="Endereço">
              {site.address.line1}
              <br />
              {site.address.line2}, {site.address.city}
              <br />
              {site.address.zip}
            </InfoRow>
            <InfoRow icon={<WhatsAppIcon className="h-5 w-5" />} label="WhatsApp">
              {site.whatsapp.display}
            </InfoRow>
            {site.phone.confirmed && (
              <InfoRow icon={<Phone className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />} label="Telefone">
                <a href={`tel:${site.phone.tel}`} className="hover:text-magenta">{site.phone.display}</a>
              </InfoRow>
            )}
            <InfoRow icon={<Mail className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />} label="E-mail">
              <a href={`mailto:${site.email}`} className="break-all hover:text-magenta">{site.email}</a>
            </InfoRow>
            <InfoRow icon={<Clock className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />} label="Horários">
              {site.hours.map((h) => (
                <span key={h.days} className="block">{h.days}: {h.time}</span>
              ))}
            </InfoRow>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton>
                <WhatsAppIcon className="h-5 w-5" /> Falar pelo WhatsApp
              </WhatsAppButton>
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-foreground/20 px-7 text-sm font-semibold text-foreground transition-colors hover:border-magenta hover:text-magenta"
              >
                <Navigation className="h-4 w-4" /> Como chegar
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={120} className="h-full">
          <a
            href={mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="map-grid group relative flex h-full min-h-[24rem] flex-col justify-between overflow-hidden border border-border bg-background p-8 transition-shadow duration-500 hover:shadow-soft sm:p-10"
          >
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Localização</span>
            <span className="relative mx-auto flex h-20 w-20 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-rose-soft/40 motion-safe:animate-ping" aria-hidden="true" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-magenta text-background shadow-lift">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
            </span>
            <span>
              <span className="block font-display text-3xl leading-tight text-foreground">Alameda Madeira, 162</span>
              <span className="mt-1 block text-sm text-muted-foreground">Sala 407 · Ed. Quebec · Alphaville, Barueri - SP</span>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-magenta">
                Abrir no Google Maps <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-graphite pb-28 pt-20 text-background lg:pb-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-6 text-sm text-background/60">CROSP {site.crosp}</p>
          </div>
          <div className="text-sm leading-relaxed text-background/75">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-background/45">Endereço</p>
            <p className="mt-3">{site.address.line1}<br />{site.address.line2}<br />{site.address.city} · {site.address.zip}</p>
          </div>
          <div className="text-sm leading-relaxed text-background/75">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-background/45">Contatos</p>
            <ul className="mt-3 space-y-1.5">
              <li>WhatsApp {site.whatsapp.display}</li>
              {site.phone.confirmed && <li>Telefone {site.phone.display}</li>}
              <li><a href={`mailto:${site.email}`} className="hover:text-rose-soft">{site.email}</a></li>
              <li>
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-rose-soft">
                  <Instagram className="h-4 w-4" /> {site.instagram.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-16 border-t border-background/10 pt-6 text-xs text-background/55">
          Os resultados podem variar de paciente para paciente. Agende uma avaliação.
        </p>
        <div className="mt-4 flex flex-col gap-2 text-xs text-background/45 sm:flex-row sm:justify-between">
          <p>© 2026 Dra. Jacqueline Chaves Odontologia. Todos os direitos reservados.</p>
          <Link to="/privacidade" className="hover:text-rose-soft">Política de Privacidade</Link>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent("Olá! Vim pelo site e quero agendar uma avaliação com a Dra. Jacqueline.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-magenta text-background shadow-lift transition-transform duration-300 hover:scale-105 hover:bg-magenta-deep"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
