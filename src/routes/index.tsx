import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { About, Clinic, Hero } from "@/components/site/SectionsTop";
import { Differentials, Reviews, Services } from "@/components/site/SectionsMid";
import { Contact, Faq, Footer, WhatsAppFloat } from "@/components/site/SectionsBottom";

const title = "Dra. Jacqueline Chaves | Dentista em Alphaville, Barueri — Estética Dental e Harmonização Facial";
const description =
  "Clínica odontológica em Alphaville, Barueri. Estética dental, harmonização facial, clareamento, Invisalign e mais. Agende sua avaliação pelo WhatsApp. CROSP 98.237.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: "dentista Alphaville, dentista Barueri, harmonização facial Alphaville, clareamento dental Barueri, Invisalign Alphaville" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Dentist",
          name: "Dra. Jacqueline Chaves Odontologia",
          telephone: "+5511943525266",
          email: "dra.jchaves@hotmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Alameda Madeira, 162, sala 407, Ed. Quebec",
            addressLocality: "Barueri",
            addressRegion: "SP",
            postalCode: "06454-010",
            addressCountry: "BR",
          },
          openingHours: ["Mo-Th 08:00-18:00", "Fr 08:00-17:00"],
          sameAs: ["https://www.instagram.com/dra.jacqchaves/"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Clinic />
        <Services />
        <Reviews />
        <Differentials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
