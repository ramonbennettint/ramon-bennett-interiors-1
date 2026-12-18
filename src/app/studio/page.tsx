"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useStudio } from "@/context/StudioContext";
import { STUDIO_HERITAGE_STORY } from "@/data/studioData";

export default function StudioPage() {
  const { locale, openConcierge } = useStudio();

  return (
    <div className="min-h-screen bg-white text-espresso selection:bg-espresso selection:text-white">
      {/* 1. PAGE HEADER: OUR STORY, OUR TEAM & OUR VISION */}
      <section className="bg-white pt-16 pb-16 lg:pt-24 lg:pb-24 px-5 md:px-10 border-b border-espresso/10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-[11px] uppercase tracking-[0.28em] text-bronze block">
            {locale === "en"
              ? "OUR STORY · OUR TEAM · OUR VISION"
              : "NOSSA HISTÓRIA · EQUIPE · VISÃO"}
          </span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-light tracking-tight leading-[1.1] text-espresso"
          >
            {locale === "en"
              ? "The Art of Understanding: Sculpted Between Two Continents"
              : "A Arte de Compreender: Esculpida Entre Dois Continentes"}
          </motion.h1>

          <div className="w-16 h-[1px] bg-bronze/60 mx-auto" />

          <p className="text-umber text-base sm:text-lg leading-relaxed font-light max-w-2xl mx-auto pt-1">
            {STUDIO_HERITAGE_STORY.subheadline[locale]}
          </p>
        </div>
      </section>

      {/* 2. OUR STORY (Sophie Paterson Warm Color Band + Overlapping Collage + Three Family Chapters) */}
      <section className="bg-[#F4EFE8] py-20 lg:py-28 px-5 md:px-10 border-b border-espresso/10">
        <div className="max-w-[1360px] mx-auto space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="relative pb-12 sm:pb-16 pr-6 sm:pr-12">
                <div className="w-[78%] sm:w-[76%] relative aspect-[4/5] overflow-hidden bg-white shadow-sm">
                  <Image
                    src="/images/people_ramon.png"
                    alt="Ramon Bennett — Founder & Creative Director"
                    fill
                    priority
                    sizes="(max-width: 1024px) 75vw, 45vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="w-[46%] sm:w-[44%] aspect-[4/5] absolute bottom-0 right-0 z-10 border-[6px] sm:border-[10px] border-[#F4EFE8] shadow-xl overflow-hidden bg-white">
                  <Image
                    src="/images/studio_craftsmanship_1.jpg"
                    alt="Márcia Ribeiro — 30 Years of Master Bespoke Joinery"
                    fill
                    sizes="(max-width: 1024px) 45vw, 25vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="absolute top-6 right-2 sm:top-10 sm:right-6 z-20 w-20 h-20 sm:w-24 sm:h-24 bg-white border border-espresso/10 shadow-md flex items-center justify-center p-3 sm:p-4">
                  <div className="relative w-full h-full">
                    <Image
                      src="/images/logo_seahorse.png"
                      alt="Ramon Bennett Interiors Crest"
                      fill
                      sizes="96px"
                      className="object-contain object-center"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <span className="text-[11px] uppercase tracking-[0.28em] text-bronze block">
                {locale === "en" ? "OUR STORY" : "NOSSA HISTÓRIA"}
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-light text-espresso leading-[1.14]">
                {STUDIO_HERITAGE_STORY.headline[locale]}
              </h2>

              <div className="space-y-4 text-umber text-sm sm:text-base leading-relaxed font-light">
                {STUDIO_HERITAGE_STORY.chapters[0].paragraphs[locale].map(
                  (p, idx) => (
                    <p key={idx}>{p}</p>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Remaining Origin Chapters (Specification & Spatial Psychology) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 pt-12 border-t border-espresso/15">
            {STUDIO_HERITAGE_STORY.chapters.slice(1).map((chapter) => (
              <article key={chapter.title.en} className="space-y-5">
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-espresso leading-snug">
                  {chapter.title[locale]}
                </h3>
                <div className="space-y-4 text-umber text-sm sm:text-base leading-relaxed font-light">
                  {chapter.paragraphs[locale].map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Box-Free Family Lineage Strip */}
          <div className="pt-8 border-t border-espresso/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="font-serif text-xl sm:text-2xl text-espresso font-light">
              {locale === "en"
                ? "A Three-Decade Family Lineage"
                : "Três Décadas de Tradição Familiar"}
            </p>
            <p className="text-sm text-umber font-light max-w-xl">
              {locale === "en"
                ? "Ramon Bennett alongside master joiner Márcia Ribeiro and operations director Mariana Figueiredo."
                : "Ramon Bennett ao lado da mestre em marcenaria Márcia Ribeiro e da diretora de operações Mariana Figueiredo."}
            </p>
          </div>
        </div>
      </section>

      {/* 3. OUR TEAM (Three Vocation Pillars. One Family Standard.) */}
      <section className="bg-white py-24 lg:py-32 px-5 md:px-10 border-b border-espresso/10">
        <div className="max-w-[1360px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.28em] text-bronze block">
              {locale === "en" ? "OUR TEAM" : "NOSSA EQUIPE"}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-espresso">
              {locale === "en"
                ? "Three Vocation Pillars. One Family Standard."
                : "Três Pilares de Vocação. Um Único Padrão Familiar."}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {STUDIO_HERITAGE_STORY.pillars.map((person) => (
              <div
                key={person.name}
                className="group bg-white border border-espresso/10 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F8F8F6]">
                    <Image
                      src={person.portrait}
                      alt={person.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 sm:p-8 space-y-3">
                    <h3 className="font-serif text-2xl sm:text-3xl text-espresso font-light">
                      {person.name}
                    </h3>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-bronze">
                      {person.role[locale]}
                    </p>
                    <p className="text-sm text-umber font-light leading-relaxed pt-2">
                      {person.bio[locale]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR VISION */}
      <section className="bg-white py-20 lg:py-28 px-5 md:px-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-[11px] uppercase tracking-[0.28em] text-bronze block">
            {locale === "en" ? "OUR VISION" : "NOSSA VISÃO"}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-espresso leading-[1.14]">
            {locale === "en"
              ? "Every Space Reflects Who You Are, Honours Who You Have Been, and Embraces Who You Aspire to Become."
              : "Cada Espaço Reflete Quem Você É, Honra Sua História e Acolhe Quem Você Deseja Se Tornar."}
          </h2>
          <p className="text-umber text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            {locale === "en"
              ? "Guided by attentive listening, spatial psychology, and thirty years of bespoke workshop fabrication, our studio creates private residences and hospitality sanctuaries meant to be lived in deeply and remembered for generations."
              : "Guiado pela escuta atenta, psicologia espacial e trinta anos de alta marcenaria artesanal, nosso estúdio cria residências e refúgios concebidos para serem vividos com intensidade e atravessarem gerações."}
          </p>
          <div className="pt-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2.5 border border-espresso px-7 py-3.5 text-xs uppercase tracking-[0.24em] text-espresso hover:bg-espresso hover:text-white transition-colors duration-300"
            >
              <span>
                {locale === "en" ? "Explore Selected Works" : "Ver Portfólio Selecionado"}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FINAL CALL-TO-ACTION SECTION (1508 Interiors Approach) */}
      <section className="relative w-full h-[65vh] min-h-[480px] overflow-hidden bg-obsidian flex items-center justify-center">
        <Image
          src="/images/home_golden_living_room.png"
          alt="Every Space Has A Story. Let's Discover Yours — Ramon Bennett Interiors"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center text-white space-y-8">
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.12]">
            {locale === "en"
              ? "Every Space Has A Story. Let's Discover Yours"
              : "Cada Espaço Tem Uma História. Vamos Descobrir a Sua"}
          </h2>

          <div>
            <button
              type="button"
              onClick={() => openConcierge()}
              className="inline-flex items-center gap-3 bg-white text-espresso hover:bg-bronze hover:text-white px-9 py-4 text-xs uppercase tracking-[0.26em] font-medium transition-colors duration-300"
            >
              <span>
                {locale === "en" ? "Begin Your Story" : "Comece Sua História"}
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
