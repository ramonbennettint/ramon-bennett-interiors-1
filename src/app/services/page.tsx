"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useStudio } from "@/context/StudioContext";

const SECTORS = [
  {
    id: "residential",
    title: { en: "RESIDENTIAL", pt: "RESIDENCIAL" },
    caption: {
      en: "Private interiors that reflect a unique way of living, combining timeless design, comfort and lasting value.",
      pt: "Interiores privados que refletem um modo único de viver, unindo design atemporal, conforto e permanência.",
    },
    image: "/images/08_after_kensington_london_sanctuary.jpg",
    href: "/projects?category=Residential",
  },
  {
    id: "commercial",
    title: { en: "COMMERCIAL", pt: "COMERCIAL" },
    caption: {
      en: "Considered and distinctive environments that enhance brands, experiences and everyday performance.",
      pt: "Ambientes autorais que fortalecem marcas, elevam a experiência e apoiam a rotina executiva.",
    },
    image: "/images/residential_alphaville_1.png",
    href: "/projects",
  },
  {
    id: "hospitality",
    title: { en: "HOSPITALITY", pt: "HOSPITALIDADE" },
    caption: {
      en: "Distinctive interiors for hotels and private lounges, where atmosphere, story and detail combine.",
      pt: "Interiores singulares para hotéis e lounges, onde atmosfera, narrativa e detalhe se encontram.",
    },
    image: "/images/05_rua_do_palacio_hospitality_lounge.jpg",
    href: "/projects?category=Hospitality",
  },
];

const SERVICES_ROWS = [
  {
    title: {
      en: "INTERIOR DESIGN & INTERIOR ARCHITECTURE",
      pt: "DESIGN DE INTERIORES & ARQUITETURA",
    },
    description: {
      en: "From concept to delivery, we create cohesive, beautifully resolved interiors that bring together spatial psychology, architectural clarity and bespoke detail.",
      pt: "Do conceito inicial à entrega final, criamos interiores coesos e bem resolvidos que unem psicologia espacial, precisão arquitetônica e detalhamento exclusivo.",
    },
    image: "/images/03_after_alphaville_transformed.jpg",
    imageAlt: "Interior Design and Architecture — Alphaville I Pavilion",
  },
  {
    title: {
      en: "FF&E & BESPOKE",
      pt: "MOBILIÁRIO & MARCENARIA SOB MEDIDA",
    },
    description: {
      en: "Curated furniture, lighting and finishes, alongside full-scale bespoke joinery crafted in our thirty-year Salvador workshop to elevate each space with enduring character.",
      pt: "Curadoria de mobiliário, luminárias e acabamentos, somada à marcenaria artesanal produzida em nossa oficina de trinta anos em Salvador para conferir caráter atemporal.",
    },
    image: "/images/04_bespoke_joinery_atelier_detail.jpg",
    imageAlt: "Bespoke Joinery Detail — Fluted Walnut and Calacatta Viola",
  },
  {
    title: {
      en: "PROCUREMENT & INSTALLATION",
      pt: "SUPRIMENTOS & INSTALAÇÃO EXECUTIVA",
    },
    description: {
      en: "A seamless and disciplined management service, from artisan sourcing and legal governance to on-site fitting, ensuring every element is delivered with precision.",
      pt: "Gestão completa e rigorosa, da seleção de fornecedores e governança contratual à montagem fina em obra, garantindo execução fiel do início ao fim.",
    },
    image: "/images/12_salvador_atelier_woodworking.jpg",
    imageAlt: "Salvador Atelier Procurement and Craftsmanship",
  },
  {
    title: {
      en: "FINAL STYLING",
      pt: "PRODUÇÃO FINAL & CURADORIA DE ARTE",
    },
    description: {
      en: "The finishing layer that brings a sanctuary to life, with considered art, collectible objects and organic textures that add depth, warmth and calm.",
      pt: "A camada final que desperta a alma do espaço, com obras de arte, objetos selecionados e texturas naturais que trazem profundidade, equilíbrio e acolhimento.",
    },
    image: "/images/residential_alphaville_2.png",
    imageAlt: "Final Styling — Intimate Conversation Salon",
  },
];

const DESIGN_PROCESS_STAGES = [
  {
    number: "01",
    title: { en: "01. Initial Consultation", pt: "01. Consulta Inicial" },
    desc: {
      en: "Understanding your needs, lifestyle and vision.",
      pt: "Compreendendo suas necessidades, rotina e visão.",
    },
    image: "/images/05_rua_do_palacio_hospitality_lounge.jpg",
  },
  {
    number: "02",
    title: {
      en: "02. Briefing & Site Assessment",
      pt: "02. Briefing & Levantamento",
    },
    desc: {
      en: "Analyzing the space and possibilities.",
      pt: "Analisando o espaço e seu potencial arquitetônico.",
    },
    image: "/images/studio_craftsmanship_1.jpg",
  },
  {
    number: "03",
    title: { en: "03. Concept Development", pt: "03. Conceito Criativo" },
    desc: {
      en: "Creating the aesthetic direction and mood.",
      pt: "Definindo a direção estética, paletas e atmosfera.",
    },
    image: "/images/04_bespoke_joinery_atelier_detail.jpg",
  },
  {
    number: "04",
    title: {
      en: "04. Design Development",
      pt: "04. Desenvolvimento de Projeto",
    },
    desc: {
      en: "Developing detailed plans and visualizations.",
      pt: "Elaborando plantas detalhadas e visualizações 3D.",
    },
    image: "/images/01_hero_salvador_london_penthouse.jpg",
  },
  {
    number: "05",
    title: { en: "05. FF&E Selection", pt: "05. Curadoria de Mobiliário" },
    desc: {
      en: "Curating furniture, finishes and décor.",
      pt: "Selecionando peças, acabamentos e objetos autorais.",
    },
    image: "/images/studio_craftsmanship_2.jpeg",
  },
  {
    number: "06",
    title: {
      en: "06. Procurement & Budgeting",
      pt: "06. Suprimentos & Orçamento",
    },
    desc: {
      en: "Sourcing, negotiating and planning investments.",
      pt: "Cotação, negociação e planejamento de investimentos.",
    },
    image: "/images/11_journal_neurodesign_essay_cover.jpg",
  },
  {
    number: "07",
    title: {
      en: "07. Project Management",
      pt: "07. Gestão & Acompanhamento",
    },
    desc: {
      en: "Overseeing the implementation with precision.",
      pt: "Supervisionando a execução em obra com precisão.",
    },
    image: "/images/12_salvador_atelier_woodworking.jpg",
  },
  {
    number: "08",
    title: {
      en: "08. Final Styling & Handover",
      pt: "08. Produção Final & Entrega",
    },
    desc: {
      en: "Perfecting the details and delivering excellence.",
      pt: "Aperfeiçoando cada detalhe e entregando a obra pronta.",
    },
    image: "/images/10_neurodesign_master_suite_2400k.jpg",
  },
];

export default function ServicesPage() {
  const { locale, openConcierge } = useStudio();

  return (
    <div className="min-h-screen bg-white text-espresso selection:bg-espresso selection:text-white">
      {/* 1. FULL-WIDTH MOODY HERO BANNER */}
      <section className="relative w-full h-[52vh] min-h-[380px] lg:h-[60vh] overflow-hidden bg-obsidian flex items-center justify-center">
        <Image
          src="/images/home_golden_living_room.png"
          alt="Ramon Bennett Interiors — Our Expertise"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 text-center text-white px-6 space-y-3">
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-white/85">
            {locale === "en"
              ? "INTERIORS · ARCHITECTURE · DESIGN"
              : "INTERIORES · ARQUITETURA · DESIGN"}
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif italic text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight"
          >
            {locale === "en" ? "Our Expertise" : "Nossa Expertise"}
          </motion.h1>
        </div>
      </section>

      {/* 2. BEYOND THE SPACE + 3-COLUMN SECTOR SHOWCASE */}
      <section className="bg-white py-16 lg:py-24 px-5 md:px-10">
        <div className="max-w-[1220px] mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="font-serif italic text-3xl sm:text-4xl lg:text-[42px] font-light text-espresso">
              {locale === "en"
                ? "Beyond the Space. The Individual."
                : "Além do Espaço. O Indivíduo."}
            </h2>

            <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-espresso/85">
              {locale === "en"
                ? "RESIDENTIAL  |  COMMERCIAL  |  HOSPITALITY"
                : "RESIDENCIAL  |  COMERCIAL  |  HOSPITALIDADE"}
            </p>

            <p className="font-serif italic text-sm sm:text-base text-umber leading-relaxed pt-1">
              {locale === "en"
                ? "A design-led interior practice founded on the belief that homes, commercial spaces and hospitality environments should be a true expression of the individual."
                : "Um estúdio guiado pela convicção de que residências, espaços corporativos e ambientes de hospitalidade devem ser uma expressão genuína de quem os habita."}
            </p>
          </div>

          {/* 3-Column Sector Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
            {SECTORS.map((sector) => (
              <Link
                key={sector.id}
                href={sector.href}
                className="group block text-center space-y-4"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F8F6]">
                  <Image
                    src={sector.image}
                    alt={sector.title[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-1000 ease-editorial group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2 px-2">
                  <h3 className="font-serif text-lg sm:text-xl tracking-[0.22em] uppercase text-espresso group-hover:text-bronze transition-colors font-light">
                    {sector.title[locale]}
                  </h3>
                  <p className="font-serif italic text-xs sm:text-sm text-umber leading-relaxed">
                    {sector.caption[locale]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES — 4 ALTERNATING STAGGERED EDITORIAL ROWS */}
      <section className="bg-white pb-20 lg:pb-28 px-5 md:px-10">
        <div className="max-w-[1220px] mx-auto border-t border-espresso/15 pt-16 space-y-14 lg:space-y-20">
          <div className="text-center">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl tracking-[0.28em] uppercase text-espresso font-light">
              {locale === "en" ? "OUR SERVICES" : "NOSSOS SERVIÇOS"}
            </h2>
          </div>

          <div className="space-y-14 lg:space-y-20">
            {SERVICES_ROWS.map((row, index) => {
              const imageFirst = index % 2 === 0;
              return (
                <div
                  key={row.title.en}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  <div
                    className={`md:col-span-6 ${
                      imageFirst ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F8F6]">
                      <Image
                        src={row.image}
                        alt={row.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-center transition-transform duration-1000 ease-editorial hover:scale-105"
                      />
                    </div>
                  </div>

                  <div
                    className={`md:col-span-6 space-y-3 ${
                      imageFirst
                        ? "md:order-2 md:pl-4"
                        : "md:order-1 md:pr-4"
                    }`}
                  >
                    <h3 className="font-serif text-lg sm:text-xl lg:text-[22px] tracking-[0.18em] uppercase text-espresso font-light leading-snug">
                      {row.title[locale]}
                    </h3>
                    <p className="font-serif italic text-sm sm:text-base text-umber leading-relaxed max-w-md">
                      {row.description[locale]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3.5. OUR DESIGN PROCESS — FROM VISION TO REALITY (8 STAGES RIGHT BEFORE CONTACT) */}
      <section
        id="design-process"
        className="bg-[#FAF6F0] py-20 lg:py-28 px-5 md:px-10 border-t border-espresso/10"
      >
        <div className="max-w-[1320px] mx-auto space-y-12 lg:space-y-14">
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center gap-6">
              <div className="hidden sm:block h-[1px] flex-1 bg-bronze/40" />
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-espresso tracking-tight">
                {locale === "en" ? "Our Design Process" : "Nosso Processo Criativo"}
              </h2>
              <div className="hidden sm:block h-[1px] flex-1 bg-bronze/40" />
            </div>

            <p className="font-serif italic text-lg sm:text-xl text-espresso/85">
              {locale === "en" ? "From Vision to Reality" : "Da Visão à Realidade"}
            </p>

            <p className="text-xs sm:text-sm text-umber font-light max-w-2xl mx-auto">
              {locale === "en"
                ? "Our process combines creativity, expertise and attention to detail, guiding every project through eight carefully considered stages."
                : "Nosso processo une criatividade, rigor técnico e atenção aos detalhes, conduzindo cada projeto por oito etapas cuidadosamente estruturadas."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">
            {DESIGN_PROCESS_STAGES.map((stage) => (
              <div key={stage.number} className="group space-y-3.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-white shadow-sm">
                  <Image
                    src={stage.image}
                    alt={stage.title[locale]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-serif text-lg sm:text-xl text-espresso font-normal">
                    {stage.title[locale]}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-umber font-light leading-relaxed">
                    {stage.desc[locale]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DARK OLIVE-CHARCOAL FINAL CTA BAND */}
      <section className="bg-[#2C2F24] text-white py-16 lg:py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-7">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl tracking-[0.22em] uppercase font-light leading-relaxed">
            {locale === "en" ? (
              <>
                Let&apos;s Create Something
                <br />
                Extraordinary.
              </>
            ) : (
              <>
                Vamos Criar Algo
                <br />
                Extraordinário.
              </>
            )}
          </h2>

          <div>
            <button
              type="button"
              onClick={() => openConcierge()}
              className="inline-block border border-white/60 hover:bg-white hover:text-[#2C2F24] text-white px-9 py-3 text-[11px] uppercase tracking-[0.26em] transition-colors duration-300"
            >
              {locale === "en" ? "ENQUIRE" : "CONTATO"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
