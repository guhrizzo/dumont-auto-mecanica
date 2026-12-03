export const site = {
  name: "Dumont Auto Mecânica",
  description:
    "Oficina mecânica no Centro de Pederneiras, SP. Fale com a Dumont Auto Mecânica pelo WhatsApp para agendar a manutenção do seu carro.",
  phone: "(14) 99741-7452",
  phoneHref: "+5514997417452",
  whatsappUrl: "https://wa.me/5514997417452",
  instagramUrl: "https://www.instagram.com/dumont_auto_mecanica/",
  address: {
    street: "Rua Santos Dumont, O296",
    neighborhood: "Centro",
    city: "Pederneiras",
    state: "SP",
    postalCode: "17280-043",
    country: "BR",
  },
  hours: [
    { opens: "07:30", closes: "11:30" },
    { opens: "13:00", closes: "18:00" },
  ],
} as const;

export function getSiteUrl() {
  const explicitUrl = process.env.SITE_URL?.trim();
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const candidate = explicitUrl || (vercelHost && `https://${vercelHost}`);

  if (!candidate) return undefined;

  try {
    const url = new URL(candidate);
    if (url.protocol === "https:" || url.protocol === "http:") {
      return new URL(url.origin);
    }
  } catch {
    return undefined;
  }
}

export const siteUrl = getSiteUrl();
