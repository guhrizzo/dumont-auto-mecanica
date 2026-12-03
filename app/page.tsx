import Image from "next/image";
import {
  IconArrowDown,
  IconArrowUp,
  IconArrowUpRight,
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconMapPin,
  IconPlus,
} from "@tabler/icons-react";
import { Motion } from "./motion";
import { HeroVideo } from "./hero-video";
import { FloatingWhatsApp } from "./floating-whatsapp";
import { Wordmark } from "./wordmark";
import { site } from "../lib/site";

const mapQuery = encodeURIComponent("Auto Mecânica Dumont, Rua Santos Dumont 296, Pederneiras, SP");
const directions = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
const mapEmbed = `https://www.google.com/maps?q=${mapQuery}&hl=pt-BR&z=17&output=embed`;
const rizzoWhatsAppUrl = "https://wa.me/5514997567621?text=" +
  encodeURIComponent("Olá, Gustavo! Cheguei pelo site da Dumont Auto Mecânica, gostei do trabalho e gostaria de conversar com você.");
const services = [
  ["Revisão preventiva", "Vai viajar ou está na hora da revisão? Conte à oficina a quilometragem e o histórico do carro para orientar a avaliação."],
  ["Diagnóstico automotivo", "Luz no painel, ruído ou perda de desempenho? Descreva quando o sintoma aparece para ajudar a investigar a causa."],
  ["Freios e suspensão", "Se o carro vibra ao frear ou faz barulho em piso irregular, fale com a oficina para verificar os componentes."],
  ["Óleo e filtros", "Informe o modelo, o ano e o motor do carro para consultar os itens adequados e agendar a troca."],
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#hero-title">Pular para o conteúdo</a>
      <main id="conteudo">
        <div className="hero-stage" id="inicio">
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-visual">
              <Image src="/oficina.webp" alt="" fill preload sizes="100vw" />
            </div>
            <HeroVideo />
            <div className="hero-shade" aria-hidden="true" />
            <header className="wrap masthead">
              <a href="#inicio" aria-label="Dumont Auto Mecânica, início"><Wordmark /></a>
              <nav aria-label="Menu principal" className="flex items-center">
                <a href="#servicos">Serviços</a><a href="#oficina">A oficina</a><a href="#contato" className="nav-contact">Contato</a>
              </nav>
              <a href={site.whatsappUrl} className="button button-top" aria-label="Chamar no WhatsApp" target="_blank" rel="noopener noreferrer"><IconBrandWhatsapp aria-hidden="true" size={17} /> <span>WhatsApp</span><IconArrowUpRight aria-hidden="true" className="top-arrow" size={15} /></a>
            </header>
            <div className="wrap hero-content">
              <div className="hero-kicker flex items-center justify-between"><span><i /> OFICINA MECÂNICA</span><span className="hero-location">PEDERNEIRAS, SP <IconMapPin aria-hidden="true" size={13} /></span></div>
              <div className="hero-copy">
                <h1 id="hero-title" className="hero-title" tabIndex={-1} data-intro>
                  <span>Seu carro.</span>
                  <span>Em boas mãos.</span>
                  <span className="hero-signature">Dumont Auto Mecânica</span>
                </h1>
                <p className="sr-only">Manutenção e reparo automotivo no Centro de Pederneiras.</p>
              </div>
              <div className="hero-actions" data-intro>
                <a href={site.whatsappUrl} className="button button-red" target="_blank" rel="noopener noreferrer">Agendar avaliação <IconArrowUpRight aria-hidden="true" size={20} /></a>
              </div>
              <a className="photo-link" href="#servicos">Ver serviços <IconArrowDown aria-hidden="true" size={20} stroke={1.7} /></a>
            </div>
          </section>
          <FloatingWhatsApp href={site.whatsappUrl} />
        </div>

        <section className="service-section hero-reveal" id="servicos" aria-labelledby="services-title">
          <div className="wrap">
            <div className="section-marker" data-reveal><span className="marker-line" /> SERVIÇOS</div>
            <div className="section-heading" data-reveal>
              <h2 className="display" id="services-title">O que seu carro<br className="desktop-break" /> precisa?</h2>
            </div>
            <div className="service-grid">
              <figure className="detail-photo" data-reveal>
                <Image src="/detalhe.webp" alt="Detalhe ilustrativo de inspeção do sistema de freios" fill sizes="(max-width: 760px) 94vw, 36vw" />
                <figcaption>MANUTENÇÃO AUTOMOTIVA</figcaption>
              </figure>
              <div className="service-list" data-reveal>
                {services.map(([name, description]) => (
                  <details key={name}>
                    <summary><span>{name}</span><IconPlus aria-hidden="true" size={23} stroke={1.6} /></summary>
                    <div className="service-answer"><p>{description}</p></div>
                  </details>
                ))}
                <a className="text-link" href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">Consultar um serviço <IconArrowUpRight aria-hidden="true" size={18} /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section" id="oficina" aria-labelledby="about-title">
          <div className="wrap about-grid">
            <div className="section-marker about-label" data-reveal><span className="marker-line" /> A OFICINA</div>
            <div className="about-copy" data-reveal>
              <h2 className="display" id="about-title">No Centro de<br />Pederneiras.</h2>
              <p>A Dumont é uma oficina de manutenção e reparo automotivo. Acompanhe o dia a dia da oficina no Instagram ou fale com a equipe para agendar uma avaliação.</p>
              <a href={site.instagramUrl} className="text-link" target="_blank" rel="noopener noreferrer"><IconBrandInstagram aria-hidden="true" size={20} /> Acompanhar no Instagram <IconArrowUpRight aria-hidden="true" size={17} /></a>
            </div>
            <div className="about-map" data-reveal>
              <iframe
                title="Localização da Auto Mecânica Dumont no Google Maps"
                src={mapEmbed}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
              <a href={directions} className="text-link" target="_blank" rel="noopener noreferrer"><IconMapPin aria-hidden="true" size={17} /> Traçar rota no Google Maps <IconArrowUpRight aria-hidden="true" size={16} /></a>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contato" aria-labelledby="contact-title">
          <div className="wrap">
            <div className="section-marker" data-reveal><span className="marker-line" /> CONTATO</div>
            <div className="contact-main" data-reveal>
              <h2 className="display" id="contact-title">Vamos falar<br />do seu carro?</h2>
              <a href={site.whatsappUrl} className="button button-white" target="_blank" rel="noopener noreferrer"><IconBrandWhatsapp aria-hidden="true" size={20} /> Chamar no WhatsApp <IconArrowUpRight aria-hidden="true" size={20} /></a>
            </div>
            <div className="contact-info">
              <div><h3>Endereço</h3><address>{site.address.street} · {site.address.neighborhood}<br />{site.address.city}, {site.address.state} · CEP {site.address.postalCode}</address><a href={directions} target="_blank" rel="noopener noreferrer">Traçar rota <IconArrowUpRight aria-hidden="true" size={15} /></a></div>
              <div><h3>Atendimento</h3><p>Segunda a sexta<br />07h30 às 11h30 e 13h às 18h</p></div>
              <div><h3>WhatsApp</h3><a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">{site.phone} <IconArrowUpRight aria-hidden="true" size={15} /></a></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <div className="footer-main flex items-center justify-between">
          <a href="#inicio" aria-label="Dumont Auto Mecânica, início"><Wordmark /></a>
          <p className="footer-credit">
            Desenvolvido por
            <a href={rizzoWhatsAppUrl} target="_blank" rel="noopener noreferrer" aria-label="Gustavo Rizzo no WhatsApp comercial">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 256 256">
                <path d="M42 48H190L65 120H190L65 192H134" fill="none" stroke="#14161f" strokeWidth="34" strokeLinejoin="miter" strokeMiterlimit="2" />
                <circle cx="192" cy="192" r="28" fill="#2563eb" />
              </svg>
              <span>Gustavo Rizzo</span>
            </a>
          </p>
          <a className="text-link" href="#inicio">Voltar ao topo <IconArrowUp aria-hidden="true" size={16} /></a>
        </div>
      </footer>
      <Motion />
    </>
  );
}
