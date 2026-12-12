import { ArrowRight } from "lucide-react";
import retrato from "@/assets/dra-retrato-ia.jpg.asset.json";
import atendimento from "@/assets/atendimento.jpg.asset.json";
import recepcao from "@/assets/recepcao.jpg.asset.json";
import consultorio from "@/assets/consultorio.jpg.asset.json";
import draConsultorio from "@/assets/dra-consultorio.jpg.asset.json";
import { site } from "@/lib/site";
import { GhostButton, WhatsAppButton, WhatsAppIcon } from "./Buttons";
import { LogoMark } from "./Logo";
import { Eyebrow, FadeIn, Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-20">
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-rose-soft/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-10 lg:pb-28 lg:pt-16">
        <div className="relative order-2 lg:order-1">
          <FadeIn>
            <Eyebrow>Odontologia • Alphaville</Eyebrow>
          </FadeIn>
          <FadeIn delay={80}>
            <h1 className="mt-6 font-display text-[2.7rem] font-medium leading-[1.02] text-foreground sm:text-6xl lg:text-[4.6rem]">
              Seu sorriso merece cuidado, atenção e <em className="text-magenta">excelência.</em>
            </h1>
          </FadeIn>
          <FadeIn delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Um atendimento odontológico pensado para cuidar de você com atenção aos detalhes,
              profissionalismo e acolhimento em cada etapa.
            </p>
          </FadeIn>
          <FadeIn delay={240}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton>
                <WhatsAppIcon className="h-4 w-4" />
                Agendar uma avaliação
              </WhatsAppButton>
              <GhostButton href="#clinica">
                Conheça a clínica <ArrowRight className="h-4 w-4" />
              </GhostButton>
            </div>
          </FadeIn>
          <FadeIn delay={320}>
            <dl className="mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-border pt-6 text-sm">
              <div>
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Mestre em
                </dt>
                <dd className="mt-1 font-display text-xl text-foreground">Endodontia</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Especialista em
                </dt>
                <dd className="mt-1 font-display text-xl text-foreground">Radiologia · USP</dd>
              </div>
            </dl>
          </FadeIn>
        </div>

        <FadeIn className="relative order-1 lg:order-2">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -left-4 -top-4 h-full w-full border border-rose-soft sm:-left-6 sm:-top-6" aria-hidden="true" />
            <div className="relative aspect-[15/16] overflow-hidden bg-muted">
              <img
                src={retrato.url}
                alt="Dra. Jacqueline Chaves na recepção da clínica, em frente ao logotipo"
                width={1142}
                height={1377}
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 flex items-center gap-4 border border-border bg-background/95 p-4 shadow-soft backdrop-blur sm:-left-10 sm:right-auto sm:max-w-xs">
              <LogoMark className="h-9 w-11 shrink-0" />
              <div className="min-w-0">
                <p className="font-display text-lg leading-tight text-foreground">Dra. Jacqueline Chaves</p>
                <p className="mt-0.5 text-xs text-muted-foreground">Cirurgiã-dentista · CROSP {site.crosp}</p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="sobre" className="bg-neutral-soft py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-24 lg:px-10">
        <Reveal>
          <div className="relative">
            <div className="aspect-[5/6] overflow-hidden bg-muted">
              <img
                src={atendimento.url}
                alt="Dra. Jacqueline Chaves realizando um procedimento de harmonização facial"
                width={750}
                height={908}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="absolute -right-3 bottom-10 hidden bg-magenta px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-background sm:block">
              CROSP {site.crosp}
            </span>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <Eyebrow>Sobre a profissional</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl">
              Mais do que cuidar de sorrisos, cuidar de pessoas.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-8 text-lg leading-relaxed text-foreground/80">
              Formada e pós-graduada pela Universidade Paulista, a Dra. Jacqueline Chaves é mestre em
              endodontia pela São Leopoldo Mandic. Especialista em radiologia pela USP. É capacitada para
              aplicação de botox e preenchimento.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <ul className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2">
              {[
                ["Graduação e pós", "Universidade Paulista"],
                ["Mestrado em endodontia", "São Leopoldo Mandic"],
                ["Especialização em radiologia", "USP"],
                ["Capacitação", "Botox e preenchimento"],
              ].map(([t, d]) => (
                <li key={t} className="bg-neutral-soft p-5">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{t}</p>
                  <p className="mt-1.5 font-display text-xl text-foreground">{d}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              {site.fullName} · CROSP {site.crosp}
            </p>
          </Reveal>
          <Reveal delay={220}>
            <WhatsAppButton className="mt-10">Agende sua consulta</WhatsAppButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Clinic() {
  return (
    <section id="clinica" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <Reveal>
            <Eyebrow>A clínica</Eyebrow>
            <h2 className="mt-6 max-w-lg font-display text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl">
              Um espaço claro e acolhedor, em Alphaville.
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-md text-muted-foreground lg:justify-self-end">
              Alameda Madeira, 162 — sala 407, Ed. Quebec. Consultório com vista para o verde, no coração de
              Alphaville.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-6">
          <Reveal className="sm:col-span-2 lg:col-span-1">
            <figure className="group overflow-hidden bg-muted">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={recepcao.url} alt="Recepção da clínica com o logotipo Dra. Jacqueline Chaves Odontologia" width={750} height={1180} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
              </div>
            </figure>
          </Reveal>
          <Reveal delay={100}>
            <figure className="group overflow-hidden bg-muted lg:mt-16">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={consultorio.url} alt="Consultório odontológico com janela ampla e vista para árvores" width={750} height={1311} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
              </div>
            </figure>
          </Reveal>
          <Reveal delay={200}>
            <figure className="group overflow-hidden bg-muted">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={draConsultorio.url} alt="Dra. Jacqueline Chaves no consultório, de jaleco e máscara" width={750} height={933} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
              </div>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
