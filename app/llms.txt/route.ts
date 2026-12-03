import { site, siteUrl } from "../../lib/site";

export const dynamic = "force-static";

export function GET() {
  const { address } = site;
  const hours = site.hours.map(({ opens, closes }) => `${opens}–${closes}`);
  const links = [
    siteUrl && `- [Site](${siteUrl.href})`,
    `- [Agendamento pelo WhatsApp](${site.whatsappUrl})`,
    `- [Instagram oficial](${site.instagramUrl})`,
  ].filter(Boolean);

  const content = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Atendimento",
    "",
    `- Endereço: ${address.street}, ${address.neighborhood}, ${address.city}/${address.state}, CEP ${address.postalCode}`,
    `- Horário: segunda a sexta, das ${hours.join(" e das ")}`,
    `- Telefone e WhatsApp: ${site.phone}`,
    "",
    "## Links oficiais",
    "",
    ...links,
    "",
  ].join("\n");

  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
