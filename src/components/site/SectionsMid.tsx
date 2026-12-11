import { ArrowUpRight, HeartHandshake, Sparkles, Star, UserRound, Leaf } from "lucide-react";
import { site, whatsappUrl } from "@/lib/site";
import { Eyebrow, Reveal } from "./Reveal";

const odonto = [
  ["Faceta em resina", "Correção de forma, cor e proporção dos dentes com resina composta."],
  ["Lente de resina", "Camada fina de resina para refinar a estética do sorriso."],
  ["Clínica geral", "Consultas, prevenção, limpeza e restaurações do dia a dia."],
  ["Pediatria", "Atendimento odontológico dedicado às crianças."],
  ["Endodontia", "Tratamento de canal para preservar o dente natural."],
  ["Ortodontia", "Alinhamento dos dentes e correção da mordida."],
  ["Invisalign", "Alinhadores transparentes para o tratamento ortodôntico."],
  ["Clareamento dental", "Clareamento dos dentes com acompanhamento profissional."],
  ["Prótese", "Reabilitação de dentes perdidos ou desgastados."],
  ["Cirurgia", "Procedimentos cirúrgicos odontológicos, como extrações."],
  ["Implante", "Reposição de dentes com implantes dentários."],
] as const;

const harmon = [
  ["Botox / toxina botulínica", "Aplicação de toxina botulínica (Dysport)."],
  ["Preenchimento labial", "Contorno e volume dos lábios com preenchimento."],
  ["Sculptra", "Bioestimulador de colágeno."],
  ["Full face", "Planejamento de harmonização do rosto como um todo."],
  ["Microagulhamento + PDRN", "Protocolo de microagulhamento associado ao PDRN."],
  ["Laser CO2", "Tratamento da pele com laser CO2."],
  ["Ultraformer", "Tecnologia de ultrassom microfocado."],
] as const;

const convenios = ["Omint", "Mediservice", "Careplus", "Amil Dental"];

function ServiceList({ title, items }: { title: string; items: readonly (readonly [string, string])[] }) {
  return (
    <div>
      <h3 className="flex items-baseline justify-between border-b border-foreground/80 pb-4 font-display text-3xl text-foreground">
        {title}
        <span className="font-sans text-xs font-medium tracking-[0.2em] text-muted-foreground">
          {String(items.length).padStart(2, "0")}
        </span>
      </h3>
      <ul>
        {items.map(([name, desc], i) => (
          <li key={name}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[2.2rem_minmax(0,1fr)_auto] items-start gap-3 border-b border-border py-5 transition-colors hover:bg-neutral-soft sm:px-3"
            >
              <span className="pt-1 text-xs font-semibold text-pink">{String(i + 1).padStart(2, "0")}</span>
              <span className="min-w-0">
                <span className="block font-display text-[1.45rem] leading-tight text-foreground transition-colors group-hover:text-magenta">
                  {name}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{desc}</span>
              </span>
              <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-foreground/60 transition-colors group-hover:text-magenta">
                <span className="hidden sm:inline">Saber mais</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Services() {
  return (
    <section id="tratamentos" className="bg-neutral-soft py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <Eyebrow>Tratamentos</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-display text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl">
            Cuidados que fazem a diferença no seu sorriso.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal><ServiceList title="Odontologia" items={odonto} /></Reveal>
          <Reveal delay={120}>
            <ServiceList title="Harmonização facial" items={harmon} />
            <div className="mt-12 border border-border bg-background p-7">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Convênios</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {convenios.map((c) => (
                  <li key={c} className="border border-border px-4 py-2 text-sm font-medium text-foreground">{c}</li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">Consulte a cobertura do seu plano com a nossa equipe.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const reviews = [
  {
    name: "Luiza Apollaro",
    when: "Avaliação no Google",
    text: "Já fazia um tempo que eu estava procurando uma boa clinica de Odontologia em Alphaville e a experiência que eu tive na clínica da Dra. Jacque foi simplesmente incrível. Nunca havia sido tão bem atendida. Recomendo de olhos fechados!!",
  },
  {
    name: "Cauana Grando",
    when: "Avaliação no Google",
    text: "… maravilhoso! Fui depois de ver comentários positivos aqui no google e podem confiar, foi de fato ótimo! Desde a recepcionista, o atendimento no horário marcado e a Dra Jacqueline que é uma querida, super competente e cuidadosa.",
  },
  {
    name: "Bina Ricci",
    when: "Avaliação no Google",
    text: "Um atendimento de excelência, muito profissional e humanizado com muito carinho e dedicação!! Eu e minha filha de 18meses nos consultamos e fomos surpreendidas com tanto mimo que indicamos para toda família!! Gratidão 🙏🏼 ❤️",
  },
];

export function Reviews() {
  return (
    <section id="avaliacoes" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <Eyebrow>Avaliações</Eyebrow>
            <h2 className="mt-6 max-w-xl font-display text-4xl font-medium leading-[1.08] text-foreground sm:text-5xl">
              A confiança de quem já conhece nosso trabalho.
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <a
              href={site.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex items-center gap-2 text-sm font-semibold text-magenta"
            >
              Ver todas as avaliações <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 100} className="h-full">
              <figure className="flex h-full flex-col border border-border bg-background p-8 transition-all duration-500 hover:-translate-y-1 hover:border-rose-soft hover:shadow-soft">
                <div className="flex gap-1 text-pink" aria-label="5 de 5 estrelas">
                  {[0, 1, 2, 3, 4].map((s) => <Star key={s} className="h-4 w-4 fill-current" aria-hidden="true" />)}
                </div>
                <blockquote className="mt-6 flex-1 font-display text-[1.3rem] leading-snug text-foreground">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-8 border-t border-border pt-5">
                  <p className="font-semibold text-foreground">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.when}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// [CONFIRMAR] Diferenciais sugeridos — revisar com a clínica antes de publicar.
const differentials = [
  { icon: HeartHandshake, title: "Atendimento humanizado", text: "Escuta atenta e cuidado em cada consulta." },
  { icon: UserRound, title: "Atenção individualizada", text: "Cada plano pensado para o seu caso." },
  { icon: Leaf, title: "Ambiente acolhedor", text: "Um espaço claro e tranquilo em Alphaville." },
  { icon: Sparkles, title: "Compromisso com o cuidado", text: "Dedicação à sua saúde bucal." },
];

export function Differentials() {
  return (
    <section className="bg-graphite py-24 text-background lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <Reveal>
          <h2 className="max-w-xl font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
            Um atendimento pensado em cada detalhe.
          </h2>
        </Reveal>
        <ul className="mt-16 grid gap-px bg-background/10 sm:grid-cols-2 lg:grid-cols-4">
          {differentials.map((d, i) => (
            <li key={d.title} className="bg-graphite">
              <Reveal delay={i * 90} className="p-2 py-8 sm:p-8">
                <d.icon className="h-7 w-7 text-rose-soft" strokeWidth={1.2} aria-hidden="true" />
                <h3 className="mt-6 font-display text-2xl">{d.title}</h3>
                <p className="mt-2 text-sm text-background/65">{d.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
