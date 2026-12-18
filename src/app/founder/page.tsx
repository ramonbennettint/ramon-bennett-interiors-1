"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Instagram } from "lucide-react";
import { useStudio } from "@/context/StudioContext";
import { STUDIO_CONFIG, JOURNAL_ESSAYS } from "@/data/studioData";
import StudioDispatches from "@/components/StudioDispatches";

const SPEAKING_TOPICS = [
  {
    code: "KEYNOTE 01",
    title: {
      en: "The Architecture of Intimacy: How Physical Space Shapes Human Relationships",
      pt: "A Arquitetura da Intimidade: Como o Espaço Físico Molda as Relações Humanas",
    },
    audience: {
      en: "Luxury Hospitality Summits, Design Weeks (London / São Paulo), Private Members' Clubs",
      pt: "Eventos de Hospitalidade de Luxo, Semanas de Design (Londres / São Paulo), Clubes Privados",
    },
    summary: {
      en: "Drawing on 17 years in London across human sciences, law, and relationship psychology, Ramon explores why modern architectural layouts inadvertently script isolation—and how spatial psychology restores conversation, emotional safety, and desire.",
      pt: "Com base em 17 anos em Londres nas ciências humanas, direito e psicologia das relações, Ramon explora como a arquitetura contemporânea influencia o distanciamento ou a conexão profunda entre casais e famílias.",
    },
  },
  {
    code: "KEYNOTE 02",
    title: {
      en: "Neurodesign & The Executive Sanctuary: Designing for Cognitive Recovery & ADHD",
      pt: "Neurodesign e o Santuário Executivo: Projetando para Descompressão Cognitiva e TDAH",
    },
    audience: {
      en: "Private Wealth & Family Offices, Architectural Forums, Leadership Retreats",
      pt: "Family Offices, Fóruns de Arquitetura, Lideranças Executivas",
    },
    summary: {
      en: "Why high-gloss, cold-lit luxury interiors trigger chronic nervous system fatigue, and how tactile Brazilian hardwoods, acoustic absorption (NRC 0.75+), and circadian lighting create high-performance cognitive sanctuaries.",
      pt: "Por que interiores frios e reflexivos geram fadiga sensorial crônica, e como madeiras naturais, controle acústico e iluminação circadiana criam refúgios de alta recuperação mental.",
    },
  },
  {
    code: "KEYNOTE 03",
    title: {
      en: "Provenance Over Spectacle: Three Decades of Bespoke Bahian Craftsmanship",
      pt: "Permanência Acima do Espetáculo: Três Décadas de Alta Marcenaria Baiana",
    },
    audience: {
      en: "Design Academies, Collectible Design Panels, Cultural Institutions",
      pt: "Academias de Design, Painéis de Design Colecionável, Instituições Culturais",
    },
    summary: {
      en: "A personal reflection on bridging London architectural restraint with a 30-year family bespoke joinery workshop in Salvador led by Márcia Ribeiro and Mariana Figueiredo.",
      pt: "Uma reflexão sobre a ponte entre o rigor arquitetônico londrino e a tradição de mais de 30 anos da oficina familiar de alta marcenaria em Salvador.",
    },
  },
];

const INTELLECTUAL_TIMELINE = [
  {
    era: "LONDON · 17 YEARS",
    discipline: {
      en: "Human & Medical Sciences, Law & Psychotherapy",
      pt: "Ciências Humanas e Médicas, Direito & Psicoterapia",
    },
    detail: {
      en: "Built his adult life in London studying the biological, legal, and psychological architecture of human behaviour—learning to listen not only to what people say, but to what they struggle to put into words.",
      pt: "Construiu sua trajetória adulta em Londres estudando as dimensões biológicas, jurídicas e psicológicas do comportamento humano — aprendendo a escutar não apenas o que é dito, mas o que permanece silencioso.",
    },
  },
  {
    era: "SALVADOR · SINCE 1994",
    discipline: {
      en: "30+ Years of Family Bespoke Joinery & Governance",
      pt: "30+ Anos de Alta Marcenaria Familiar & Governança",
    },
    detail: {
      en: "Rooted in Aunt Márcia Ribeiro's three decades of master timber drafting and fabrication in Bahia, reinforced by sister Mariana Figueiredo's decade of legal and executive project delivery.",
      pt: "Enraizado nas três décadas de maestria artesanal da tia Márcia Ribeiro em Salvador, fortalecido pelos dez anos de carreira jurídica e gestão executiva da irmã Mariana Figueiredo.",
    },
  },
  {
    era: "CONVERGENCE · 2020–PRESENT",
    discipline: {
      en: "Ramon Bennett Interiors (London | Salvador)",
      pt: "Ramon Bennett Interiors (Londres | Salvador)",
    },
    detail: {
      en: "Uniting @ramonbennettofficial (writing, speaking, human relationships) and @ramonbennettinteriors into a single philosophical practice: Spatial Psychology & Turnkey Luxury Architecture.",
      pt: "Unindo @ramonbennettofficial (escrita, palestras e relações humanas) e @ramonbennettinteriors em uma única filosofia: Psicologia Espacial e Arquitetura de Interiores de Alto Padrão.",
    },
  },
];

export default function FounderPage() {
  const { locale, openConcierge } = useStudio();

  return (
    <div className="min-h-screen bg-white text-espresso selection:bg-espresso selection:text-white">
      {/* SECTION 1: 50/50 FULL-BLEED EDITORIAL MAGAZINE SPREAD */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-108px)] bg-white border-b border-espresso/10">
        {/* Left 50%: Pure White Editorial Print Page */}
        <div className="flex flex-col justify-between px-6 sm:px-10 lg:px-10 xl:px-14 py-8 lg:py-12 bg-white">
          {/* Top-Left Running Editorial Kicker */}
          <div className="space-y-1.5">
            <p className="font-serif text-xs sm:text-sm tracking-[0.26em] uppercase text-espresso">
              {locale === "en" ? "THE INTERVIEW" : "A ENTREVISTA"}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-umber/80">
              RAMON BENNETT · LONDON | SALVADOR
            </p>
          </div>

          {/* Generous Magazine Negative Space + Lower Asymmetric 2-Column Editorial Composition */}
          <div className="pt-10 lg:pt-16 pb-8">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-start">
              {/* Left Sub-Column: Monumental Uppercase Display Title + Editorial Lead */}
              <div className="sm:col-span-6 space-y-5">
                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif text-[30px] sm:text-[26px] lg:text-[24px] xl:text-[29px] 2xl:text-[32px] font-light uppercase tracking-[0.015em] leading-[1.1] text-espresso"
                >
                  {locale === "en" ? (
                    <>
                      The Art of
                      <br />
                      Understanding
                      <br />
                      People
                    </>
                  ) : (
                    <>
                      A Arte de
                      <br />
                      Compreender
                      <br />
                      Pessoas
                    </>
                  )}
                </motion.h1>

                <p className="font-serif italic text-base sm:text-lg text-umber leading-relaxed">
                  {locale === "en"
                    ? "A conversation with Ramon Bennett on human relationships, interiors, and the art of living."
                    : "Uma conversa com Ramon Bennett sobre relações humanas, interiores e a arte de viver."}
                </p>

                <div className="w-10 h-[1px] bg-bronze/60" />

                <div className="pt-2 space-y-2.5 text-[11px] uppercase tracking-[0.2em] font-sans">
                  <div>
                    <a
                      href={STUDIO_CONFIG.instagramPersonal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-umber hover:text-espresso transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5 text-bronze" />
                      <span>@ramonbennettofficial</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => openConcierge()}
                      className="inline-flex items-center gap-1.5 text-espresso border-b border-espresso/40 pb-0.5 hover:text-bronze hover:border-bronze transition-colors"
                    >
                      <span>
                        {locale === "en"
                          ? "Private Consultation"
                          : "Consulta Privada"}
                      </span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Sub-Column: Concise Magazine Body Paragraphs */}
              <div className="sm:col-span-6 space-y-4 text-[13.5px] sm:text-[14px] leading-[1.8] text-umber font-light">
                <p>
                  {locale === "en"
                    ? "My interior design practice is not separate from my work in human relationships, writing, and speaking. Every relationship unfolds inside a room—and every room either nurtures intimacy or quietly erodes it."
                    : "Minha prática de arquitetura de interiores não está separada do meu trabalho com relações humanas, escrita e palestras. Toda relação acontece dentro de um espaço — e cada ambiente pode nutrir a intimidade ou silenciosamente desgastá-la."}
                </p>
                <p>
                  {locale === "en"
                    ? "Ramon Bennett spent seventeen years in London immersing himself in Human and Medical Sciences, Law, and Psychotherapy before founding Ramon Bennett Interiors alongside his aunt Márcia Ribeiro and sister Mariana Figueiredo in Salvador, Brazil."
                    : "Ramon Bennett viveu dezessete anos em Londres, aprofundando-se em Ciências Humanas e Médicas, Direito e Psicoterapia antes de fundar a Ramon Bennett Interiors ao lado de sua tia Márcia Ribeiro e de sua irmã Mariana Figueiredo em Salvador."}
                </p>
                <p>
                  {locale === "en"
                    ? "Where conventional studios begin with fabric swatches and furniture catalogues, Ramon begins with an intimate diagnostic conversation. How do you wake up? Where does tension accumulate in your workday? How do you and your partner converse in the evening?"
                    : "Enquanto escritórios convencionais começam por catálogos de móveis, Ramon inicia cada projeto com uma escuta profunda: como você desperta? Onde a tensão do dia se acumula? Como o casal e a família dialogam ao anoitecer?"}
                </p>
                <p>
                  {locale === "en"
                    ? "By translating psychological truth into timeless proportion, circadian light, and heirloom Brazilian joinery, the studio creates spaces that reflect who people are, honour who they have been, and embrace who they aspire to become."
                    : "Ao traduzir verdades psicológicas em proporção atemporal, iluminação circadiana e alta marcenaria brasileira, o estúdio cria espaços que refletem quem as pessoas são, honram sua história e abraçam quem desejam se tornar."}
                </p>
              </div>
            </div>
          </div>

          {/* Subtle Bottom Studio Credit */}
          <div className="pt-6 border-t border-espresso/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-umber/70">
            <span>RAMON BENNETT INTERIORS</span>
            <span>@RAMONBENNETTOFFICIAL</span>
          </div>
        </div>

        {/* Right 50%: Full-Bleed Edge-to-Edge Editorial Portrait (Zero Overlays, Zero Borders) */}
        <div className="relative min-h-[520px] lg:min-h-[calc(100vh-108px)] w-full overflow-hidden bg-[#EFECE7]">
          <Image
            src="/images/people_ramon.png"
            alt="Ramon Bennett — Founder, Interior Architect & Author"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-top"
          />
        </div>
      </section>

      {/* SECTION 2: INTELLECTUAL TRAJECTORY (Warm #F4EFE8 Sophie Paterson Band, Borderless Hairline Columns) */}
      <section className="bg-[#F4EFE8] py-20 lg:py-28 px-6 md:px-12 border-b border-espresso/10">
        <div className="max-w-[1360px] mx-auto">
          <div className="max-w-3xl mb-14 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.28em] text-bronze block">
              {locale === "en"
                ? "PHILOSOPHY & TRAJECTORY"
                : "FILOSOFIA & TRAJETÓRIA"}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-espresso leading-[1.12]">
              {locale === "en"
                ? "The Intellectual Architecture Behind the Studio"
                : "A Arquitetura Intelectual Por Trás do Estúdio"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {INTELLECTUAL_TIMELINE.map((item) => (
              <div
                key={item.era}
                className="border-t border-espresso/15 pt-6 space-y-4"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">
                  {item.era}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-espresso leading-snug">
                  {item.discipline[locale]}
                </h3>
                <p className="text-sm text-umber font-light leading-relaxed">
                  {item.detail[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: PUBLIC SPEAKING, KEYNOTES & ADVISORY (Pure White Editorial Index) */}
      <section className="bg-white py-20 lg:py-28 px-6 md:px-12 border-b border-espresso/10">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-8">
            <div className="max-w-3xl space-y-3">
              <span className="text-[11px] uppercase tracking-[0.28em] text-bronze block">
                {locale === "en"
                  ? "SPEAKING & ADVISORY"
                  : "PALESTRAS & CONSULTORIA"}
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-espresso leading-tight">
                {locale === "en"
                  ? "Public Speaking, Keynotes & Private Advisory"
                  : "Palestras, Keynotes & Consultoria Privada"}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => openConcierge()}
              className="inline-flex items-center gap-2 border border-espresso px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-espresso hover:bg-espresso hover:text-white transition-colors shrink-0"
            >
              <span>
                {locale === "en"
                  ? "Request Speaking or Press"
                  : "Solicitar Palestra ou Imprensa"}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            {SPEAKING_TOPICS.map((topic) => (
              <div
                key={topic.code}
                className="border-t border-espresso/15 pt-6 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze">
                    {topic.code}
                  </div>
                  <h3 className="font-serif text-2xl font-light text-espresso leading-snug">
                    {topic.title[locale]}
                  </h3>
                  <p className="text-sm text-umber font-light leading-relaxed">
                    {topic.summary[locale]}
                  </p>
                </div>
                <div className="pt-4 border-t border-espresso/10">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-bronze">
                    {locale === "en" ? "Audience" : "Público"}
                  </div>
                  <div className="mt-1 text-xs text-espresso font-light">
                    {topic.audience[locale]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: SELECTED WRITING & ESSAYS (Borderless Magazine Reading Index) */}
      <section className="bg-white py-20 lg:py-28 px-6 md:px-12">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4">
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.28em] text-bronze block">
                {locale === "en" ? "THE JOURNAL" : "O BLOG EDITORIAL"}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-espresso">
                {locale === "en"
                  ? "Selected Essays by Ramon Bennett"
                  : "Ensaios Selecionados de Ramon Bennett"}
              </h2>
            </div>
            <Link
              href="/journal"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-espresso border-b border-espresso/35 pb-0.5 hover:text-bronze hover:border-bronze transition-colors"
            >
              <span>
                {locale === "en"
                  ? "View All Journal Essays"
                  : "Ver Todos os Ensaios"}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {JOURNAL_ESSAYS.map((essay) => (
              <Link
                key={essay.slug}
                href={`/journal/${essay.slug}`}
                className="group block space-y-4"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F8F8F6]">
                  <Image
                    src={essay.coverImage}
                    alt={essay.title[locale]}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-bronze">
                    {essay.category[locale]} · {essay.readTime}
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-light text-espresso group-hover:text-bronze transition-colors leading-snug">
                    {essay.title[locale]}
                  </h3>
                  <p className="text-xs sm:text-sm text-umber font-light line-clamp-3 leading-relaxed">
                    {essay.excerpt[locale]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: SYMMETRICAL 4-LOGO-4 INSTAGRAM SHOWCASE */}
      <StudioDispatches />
    </div>
  );
}
