"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import { useStudio } from "@/context/StudioContext";
import { STUDIO_HERITAGE_STORY } from "@/data/studioData";
import StudioDispatches from "@/components/StudioDispatches";

export default function StudioPage() {
  const { locale, openConcierge, projects, heroVideoUrl } = useStudio();
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const videoSrc = heroVideoUrl || "/videos/hero_ambient_loop.mp4";
  const videoPoster = "/images/01_hero_salvador_london_penthouse.jpg";
  const latestThreeProjects = projects.slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-espresso selection:bg-espresso selection:text-white">
      {/* 2.1. FULL-WIDTH VIDEO (Katharine Pooley Approach: Immediately below navbar, edge-to-edge, no margins or side spacing) */}
      <section className="relative w-full h-[76vh] sm:h-[84vh] lg:h-[88vh] overflow-hidden bg-obsidian">
        {!videoFailed ? (
          <video
            src={videoSrc}
            poster={videoPoster}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={videoPoster}
              alt="Ramon Bennett Interiors — London & Salvador"
              fill
              sizes="100vw"
              priority
              className="object-cover object-center animate-micro-life"
            />
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent px-6 sm:px-12 py-8 flex items-end justify-start">
          <button
            type="button"
            onClick={() => setVideoModalOpen(true)}
            className="inline-flex items-center gap-2.5 bg-white/90 hover:bg-white text-espresso px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] transition-colors"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>
              {locale === "en" ? "Watch Studio Film" : "Assistir Filme"}
            </span>
          </button>
        </div>
      </section>

      {/* 2.2. STUDIO INTRODUCTION (Immediately after the first video) */}
      <section className="bg-white py-20 sm:py-24 lg:py-32 px-5 md:px-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-3xl sm:text-5xl lg:text-[56px] font-light tracking-tight leading-[1.12] text-espresso"
          >
            {locale === "en"
              ? "The Art of Understanding: Sculpted Between Two Continents"
              : "A Arte de Compreender: Esculpida Entre Dois Continentes"}
          </motion.h1>

          <div className="w-16 h-[1px] bg-bronze/60 mx-auto" />

          <p className="text-umber text-base sm:text-lg leading-relaxed font-light max-w-2xl mx-auto pt-2">
            {STUDIO_HERITAGE_STORY.subheadline[locale]}
          </p>
        </div>
      </section>

      {/* 2.3. STUDIO STORY AND TEAM (Sophie Paterson Warm Color Band + Overlapping Collage) */}
      <section
        id="studio-story"
        className="bg-[#F4EFE8] py-24 lg:py-32 px-5 md:px-10 border-y border-espresso/10"
      >
        <div className="max-w-[1360px] mx-auto">
          {/* Primary Story & Team Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="relative pb-12 sm:pb-16 pr-6 sm:pr-12">
                <div className="w-[78%] sm:w-[76%] relative aspect-[4/5] overflow-hidden bg-white shadow-sm">
                  <Image
                    src="/images/people_ramon.png"
                    alt="Ramon Bennett — Founder & Creative Director"
                    fill
                    sizes="(max-width: 1024px) 75vw, 45vw"
                    className="object-cover object-top transition-transform duration-1000 ease-editorial hover:scale-105"
                  />
                </div>
                <div className="w-[46%] sm:w-[44%] aspect-[4/5] absolute bottom-0 right-0 z-10 border-[6px] sm:border-[10px] border-[#F4EFE8] shadow-xl overflow-hidden bg-white">
                  <Image
                    src="/images/studio_craftsmanship_1.jpg"
                    alt="Márcia Ribeiro — 30 Years of Master Bespoke Joinery"
                    fill
                    sizes="(max-width: 1024px) 45vw, 25vw"
                    className="object-cover object-center transition-transform duration-1000 ease-editorial hover:scale-105"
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
                {locale === "en" ? "OUR STORY & TEAM" : "NOSSA HISTÓRIA & EQUIPE"}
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

          {/* Box-Free Family Lineage Strip Below */}
          <div className="mt-16 lg:mt-20 pt-8 border-t border-espresso/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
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

      {/* The Three Team Pillars on Clean White Background */}
      <section className="bg-white py-20 lg:py-28 px-5 md:px-10 border-b border-espresso/10">
        <div className="max-w-[1360px] mx-auto">
          <div>
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <span className="text-[11px] uppercase tracking-[0.28em] text-bronze block">
                {locale === "en" ? "LEADERSHIP" : "LIDERANÇA"}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-espresso">
                {locale === "en"
                  ? "Three Vocation Pillars. One Family Standard."
                  : "Três Pilares de Vocação. Um Único Padrão Familiar."}
              </h3>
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
                      <h4 className="font-serif text-2xl sm:text-3xl text-espresso font-light">
                        {person.name}
                      </h4>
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
        </div>
      </section>

      {/* 2.4. LATEST PROJECTS (Sophie Paterson Layout: Title "Latest Projects" + 3 clickable projects) */}
      <section className="bg-white py-24 lg:py-32 px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto space-y-14">
          <div className="text-center space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.14em] uppercase text-espresso">
              {locale === "en" ? "Latest Projects" : "Projetos Recentes"}
            </h2>
            <div className="w-12 h-[1px] bg-bronze/60 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {latestThreeProjects.map((project, index) => {
              const projectImages = [
                "/images/03_after_alphaville_transformed.jpg",
                "/images/08_after_kensington_london_sanctuary.jpg",
                "/images/05_rua_do_palacio_hospitality_lounge.jpg",
              ];
              const displayImage = projectImages[index] || project.afterImage;

              return (
                <article key={project.slug} className="group text-center space-y-5">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block relative aspect-[4/5] w-full overflow-hidden bg-[#F8F8F6]"
                  >
                    <Image
                      src={displayImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-1000 ease-editorial group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-500" />
                  </Link>

                  <div className="space-y-1.5 px-2">
                    <p className="text-[10.5px] uppercase tracking-[0.24em] text-umber">
                      {project.location}
                    </p>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-block"
                    >
                      <h3 className="font-serif text-2xl sm:text-3xl font-light text-espresso group-hover:text-bronze transition-colors">
                        {project.title}
                      </h3>
                    </Link>
                    <div className="pt-1">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-espresso border-b border-espresso/30 pb-0.5 group-hover:border-bronze group-hover:text-bronze transition-colors"
                      >
                        <span>
                          {locale === "en" ? "Explore Project" : "Ver Projeto"}
                        </span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2.5. INSTAGRAM SECTION (Sophie Paterson Layout: INSTAGRAM on left-hand side, 8 images on right-hand side) */}
      <StudioDispatches />

      {/* 2.6. FINAL CALL-TO-ACTION SECTION (1508 Interiors Approach) */}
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

      {/* FULLSCREEN STUDIO FILM MODAL */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300">
          <div className="relative w-full max-w-5xl bg-obsidian text-white border border-white/20 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/70 block">
                  RAMON BENNETT INTERIORS
                </span>
                <p className="font-serif text-2xl text-white font-light">
                  {locale === "en"
                    ? "The Art of Understanding: Sculpted Between Two Continents"
                    : "A Arte de Compreender: Esculpida Entre Dois Continentes"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="p-2 border border-white/25 hover:border-white text-white transition-colors"
                aria-label="Close Cinema"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black overflow-hidden">
              <video
                src={videoSrc}
                poster={videoPoster}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
