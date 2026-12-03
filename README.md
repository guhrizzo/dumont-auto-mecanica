# Dumont Auto Mecânica

Proposta de site responsivo para a oficina de Pederneiras, SP. Usa Next.js, Tailwind CSS, GSAP, Lenis e Tabler Icons.

A [prévia pública](https://dumont-auto-mecanica.vercel.app/) está na Vercel, vinculada à branch `main` deste repositório.

## Rodar localmente

Requer Node.js 22 ou superior.

```bash
npm ci
npm run dev
```

Acesse [localhost:3000](http://localhost:3000). Para validar a compilação, rode `npm run build`.

## Publicar e compartilhar

1. Confirme com a oficina o WhatsApp, o endereço, os horários e a lista de serviços. Os dados de contato vieram da [ficha que vincula o Instagram da oficina](https://www.solutudo.com.br/empresas/sp/pederneiras/oficinas-mecanicas-para-carros/auto-mecanica-dumont-26738431). As imagens geradas no Higgsfield são ilustrativas.
2. Defina `SITE_URL` no ambiente de produção com a origem HTTPS pública da proposta. Na Vercel, o site também aceita as variáveis de domínio fornecidas pela plataforma. Deixe a URL e a capa acessíveis aos leitores de links.
3. Rode o build após configurar o endereço. Confira a capa em `/og-dumont.jpg` e cole o link público em uma nova mensagem do WhatsApp para verificar a prévia.

A página inicial inclui metadados em português, URL canônica, Open Graph e dados estruturados `AutoRepair`. O projeto serve `/robots.txt`, `/sitemap.xml` e `/llms.txt`. As seções de serviços, oficina e contato têm títulos e âncoras na mesma página.
