"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { useStudio } from "@/context/StudioContext";

interface InterviewEntry {
  index: string;
  question: { en: string; pt: string };
  answer: { en: string; pt: string };
}

const INTERVIEW_QA: InterviewEntry[] = [
  {
    index: "01",
    question: {
      en: "How did seventeen years in London across human sciences, law, and psychotherapy lead you into luxury interior architecture?",
      pt: "Como dezessete anos em Londres dedicados às ciências humanas, direito e psicoterapia conduziram você à arquitetura de interiores?",
    },
    answer: {
      en: "On the surface those disciplines look distant from timber, stone, and upholstery, yet they share a single foundation: listening deeply to how people actually live. Most residential frustration is spatial before it is psychological. When a room creates harsh reverberation, cold evening light, or fragmented circulation, the nervous system stays subtly guarded. My role is to listen to what clients feel and translate that into calm, enduring proportion.",
      pt: "À primeira vista parecem mundos distantes da madeira, da pedra e do estofado, mas compartilham a mesma raiz: escutar com profundidade como as pessoas realmente vivem. Grande parte do desgaste diário começa no espaço. Quando uma sala produz eco, iluminação fria à noite ou circulação fragmentada, o sistema nervoso permanece em alerta. Meu papel é escutar o que o cliente sente e traduzir isso em proporção calma e duradoura.",
    },
  },
  {
    index: "02",
    question: {
      en: "What changes when a studio designs around human relationships rather than showroom trends?",
      pt: "O que muda quando um estúdio projeta para as relações humanas em vez de seguir tendências de vitrine?",
    },
    answer: {
      en: "A showroom interior photographs loudly and ages quickly. An interior conceived around human intimacy quietly supports conversation, solitude, and family rituals. We pay obsessive attention to acoustic softness, tactile natural finishes that age with dignity, and seating geometry that invites two people to turn naturally toward one another.",
      pt: "Um interior de vitrine chama atenção imediata na foto, mas envelhece rápido. Um projeto guiado pelas relações humanas acolhe o diálogo, a pausa e os rituais familiares. Cuidamos do conforto acústico, de materiais naturais que ganham caráter com o tempo e da geometria do mobiliário que aproxima as pessoas naturalmente.",
    },
  },
  {
    index: "03",
    question: {
      en: "What makes your family workshop in Salvador essential to your architectural work between London and Brazil?",
      pt: "O que torna a oficina da família em Salvador essencial ao seu trabalho entre Londres e o Brasil?",
    },
    answer: {
      en: "True permanence sits in joinery tolerances. Working alongside my aunt Márcia Ribeiro, who brings more than thirty years of master bespoke woodworking, and my sister Mariana Figueiredo, who leads legal governance and operational delivery after a decade in law, allows us to draft full-scale millwork in-house and build rooms that feel cohesive down to every millimetre.",
      pt: "A verdadeira permanência reside na precisão da marcenaria. Trabalhar ao lado de minha tia Márcia Ribeiro, com mais de trinta anos de maestria em marcenaria sob medida, e de minha irmã Mariana Figueiredo, que lidera a governança contratual e executiva após dez anos de advocacia, nos permite desenhar e executar peças exclusivas com rigor milimétrico.",
    },
  },
  {
    index: "04",
    question: {
      en: "When you begin a private residential or hospitality commission, what is the very first question you ask?",
      pt: "Ao iniciar um projeto residencial ou de hospitalidade, qual é a primeira pergunta que você faz?",
    },
    answer: {
      en: "Before speaking of colour palettes or stone slabs, we ask how the client hopes to feel when they cross the threshold at the end of an intense day—and which memories from their past deserve physical permanence in their future home.",
      pt: "Antes de falar em cores ou mármores, perguntamos como o cliente deseja se sentir ao cruzar a porta ao final de um dia intenso — e quais memórias da sua história merecem ganhar forma permanente em seu futuro lar.",
    },
  },
];

export default function FounderPage() {
  const { locale, openConcierge, heroVideoUrl } = useStudio();
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const interviewVideoSrc = heroVideoUrl || "/videos/hero_ambient_loop.mp4";

  return (
    <div className="min-h-screen bg-white text-espresso selection:bg-espresso selection:text-white">
      {/* PART 1: 50/50 EDITORIAL MAGAZINE SPREAD (BIO OVERVIEW + FULL-BLEED PORTRAIT) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[calc(100vh-108px)] bg-white border-b border-espresso/10">
        {/* Left 50%: Pure White Editorial Print Page (No Instagram Repetition) */}
        <div className="flex flex-col justify-between px-6 sm:px-10 lg:px-10 xl:px-14 py-8 lg:py-12 bg-white">
          <div className="space-y-1.5">
            <p className="font-serif text-xs sm:text-sm tracking-[0.26em] uppercase text-espresso">
              {locale === "en" ? "THE INTERVIEW" : "A ENTREVISTA"}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-umber/80">
              RAMON BENNETT · LONDON | SALVADOR
            </p>
          </div>

          <div className="pt-10 lg:pt-16 pb-8">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-start">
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

                <div className="pt-2 text-[11px] uppercase tracking-[0.2em] font-sans">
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

          <div className="pt-6 border-t border-espresso/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-umber/70">
            <span>RAMON BENNETT INTERIORS</span>
            <span>LONDON | SALVADOR</span>
          </div>
        </div>

        {/* Right 50%: Full-Bleed Edge-to-Edge Portrait (Zero Overlays, Zero Borders) */}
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

      {/* PART 2: THE INTERVIEW (WRITTEN Q&A EDITORIAL FEATURE ON WARM #F4EFE8 BAND) */}
      <section className="bg-[#F4EFE8] py-20 lg:py-28 px-6 md:px-12 border-b border-espresso/10">
        <div className="max-w-4xl mx-auto space-y-14">
          <div className="text-center space-y-3">
            <span className="text-[11px] uppercase tracking-[0.28em] text-bronze block">
              {locale === "en" ? "IN CONVERSATION" : "EM CONVERSA"}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-espresso tracking-tight">
              {locale === "en"
                ? "The Interview: Space, Psychology & Craft"
                : "A Entrevista: Espaço, Psicologia & Ofício"}
            </h2>
            <div className="w-12 h-[1px] bg-bronze/60 mx-auto" />
          </div>

          <div className="divide-y divide-espresso/15 border-y border-espresso/15">
            {INTERVIEW_QA.map((item) => (
              <article
                key={item.index}
                className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start"
              >
                <div className="md:col-span-5 space-y-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze block">
                    {`Q · ${item.index}`}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-light text-espresso leading-snug">
                    {item.question[locale]}
                  </h3>
                </div>
                <div className="md:col-span-7">
                  <p className="text-sm sm:text-base text-umber font-light leading-[1.85]">
                    {item.answer[locale]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PART 3: THE INTERVIEW VIDEO (PURE WHITE CINEMA SECTION AT BOTTOM OF PAGE) */}
      <section className="bg-white py-20 lg:py-28 px-5 md:px-10">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="text-[11px] uppercase tracking-[0.28em] text-bronze block">
              {locale === "en" ? "ATELIER FILM" : "FILME DO ATELIER"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-espresso">
              {locale === "en" ? "The Interview — Film" : "A Entrevista — Vídeo"}
            </h2>
            <p className="text-sm sm:text-base text-umber font-light max-w-xl mx-auto">
              {locale === "en"
                ? "Ramon Bennett reflects on listening, spatial psychology, and three decades of artisanal craftsmanship between London and Salvador."
                : "Ramon Bennett reflete sobre a escuta, a psicologia espacial e três décadas de alta marcenaria entre Londres e Salvador."}
            </p>
          </div>

          <div className="relative aspect-video w-full overflow-hidden bg-obsidian shadow-xl">
            {isPlayingVideo ? (
              <video
                src={interviewVideoSrc}
                poster="/images/home_golden_living_room.png"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <Image
                  src="/images/home_golden_living_room.png"
                  alt="Ramon Bennett — The Interview Film"
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center p-6 text-center space-y-5">
                  <button
                    type="button"
                    onClick={() => setIsPlayingVideo(true)}
                    aria-label={
                      locale === "en"
                        ? "Play Interview Film"
                        : "Assistir à Entrevista"
                    }
                    className="w-20 h-20 rounded-full bg-white/95 hover:bg-white text-espresso flex items-center justify-center shadow-2xl transition-transform duration-300 hover:scale-105"
                  >
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </button>
                  <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-white/90">
                    {locale === "en"
                      ? "WATCH THE INTERVIEW"
                      : "ASSISTIR À ENTREVISTA"}
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="pt-4 text-center">
            <button
              type="button"
              onClick={() => openConcierge()}
              className="inline-flex items-center gap-2.5 border border-espresso px-8 py-4 text-xs uppercase tracking-[0.24em] text-espresso hover:bg-espresso hover:text-white transition-colors duration-300"
            >
              <span>
                {locale === "en"
                  ? "Schedule a Private Conversation"
                  : "Agendar Conversa Privada"}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
