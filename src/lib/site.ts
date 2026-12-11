// Dados da clínica — edite aqui. Campos marcados como "confirmed: false" ficam ocultos até a confirmação.
export const site = {
  name: "Dra. Jacqueline Chaves",
  fullName: "Jacqueline Bianca Chaves",
  crosp: "98.237",
  instagram: { handle: "@dra.jacqchaves", url: "https://www.instagram.com/dra.jacqchaves/" },
  address: {
    line1: "Alameda Madeira, 162, sala 407",
    line2: "Ed. Quebec, Alphaville",
    city: "Barueri - SP",
    zip: "CEP 06454-010",
  },
  whatsapp: { display: "(11) 94352-5266", number: "5511943525266" },
  // [CONFIRMAR] telefone fixo — mude confirmed para true após a clínica confirmar.
  phone: { display: "(11) 4688-1984", tel: "+551146881984", confirmed: false },
  email: "dra.jchaves@hotmail.com",
  hours: [
    { days: "Segunda a quinta", time: "8h às 18h" },
    { days: "Sexta", time: "8h às 17h" },
  ],
  reviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Dra.+Jacqueline+Chaves+Odontologia+Alameda+Madeira+162+Barueri",
  // Analytics: preencha somente com IDs reais. Vazio = nada é carregado.
  analytics: { gaId: "", metaPixelId: "" },
} as const;

export const whatsappMessage =
  "Olá! Vim pelo site e quero agendar uma avaliação com a Dra. Jacqueline.";

export const whatsappUrl = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(whatsappMessage)}`;

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.zip}`;

export const mapsQuery = encodeURIComponent("Alameda Madeira, 162, Alphaville, Barueri - SP, 06454-010");
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
