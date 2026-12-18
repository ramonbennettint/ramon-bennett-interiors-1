"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import { useStudio } from "@/context/StudioContext";
import StudioDispatches from "@/components/StudioDispatches";

export default function HomePage() {
  const { locale, openConcierge, projects, heroVideoUrl } = useStudio();
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const videoSrc = heroVideoUrl || "/videos/hero_ambient_loop.mp4";
  const videoPoster = "/images/01_hero_salvador_london_penthouse.jpg";
  const latestThreeProjects = projects.slice(0, 3);

  return (
    <div className="bg-white text-espresso selection:bg-espresso selection:text-white">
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

        {/* Subtle Katharine-Pooley-style bottom gradient & bottom-left film trigger (clear of bottom-right Concierge pill) */}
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
            {locale === "en"
              ? "Every space tells a story. Ours begins by listening. Uniting London spatial psychology with thirty years of master bespoke joinery in Salvador, we craft timeless interiors defined by emotional resonance and architectural precision."
              : "Cada espaço conta uma história. A nossa começa pela escuta. Unindo a psicologia espacial de Londres a trinta anos de alta marcenaria artesanal em Salvador, esculpimos interiores atemporais definidos por equilíbrio emocional e precisão arquitetônica."}
          </p>
        </div>
      </section>

      {/* 2.3. STUDIO STORY AND TEAM (Overlapping Light-Stone Editorial Panel on White Canvas) */}
      <section
        id="studio-story"
        className="bg-white py-20 lg:py-28 px-5 md:px-10 border-b border-espresso/10"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Tall Architectural / Atelier Portrait */}
            <div className="lg:col-start-1 lg:col-span-6 lg:row-start-1">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#ECE8E0]">
                <Image
                  src="/images/studio_craftsmanship_1.jpg"
                  alt="Ramon Bennett Interiors — 30 Years of Master Bespoke Joinery & Family Tradition"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-1000 ease-editorial hover:scale-105"
                />
              </div>
            </div>

            {/* Right Overlapping Pale Stone Editorial Panel */}
            <div className="lg:col-start-5 lg:col-span-7 lg:row-start-1 relative z-10 -mt-10 mx-4 sm:mx-8 lg:mt-0 lg:mx-0">
              <div className="bg-[#F3F2ED] p-8 sm:p-12 lg:p-14 xl:p-16 space-y-6 shadow-sm">
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-bronze block">
                  {locale === "en" ? "THE STUDIO & TEAM" : "O ESTÚDIO & EQUIPE"}
                </span>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-light text-espresso leading-[1.2]">
                  {locale === "en"
                    ? "An International Perspective. A Family Tradition. A Deeply Personal Approach."
                    : "Uma Perspectiva Internacional. Uma Tradição Familiar. Uma Abordagem Pessoal."}
                </h2>

                <div className="space-y-4 font-serif text-[15px] sm:text-base text-umber leading-[1.85] font-light">
                  <p>
                    {locale === "en"
                      ? "Founded by Ramon Bennett after seventeen years in London across Human Sciences, Law, and Psychotherapy, our studio bridges European architectural restraint with three decades of bespoke Brazilian craftsmanship."
                      : "Fundado por Ramon Bennett após dezessete anos em Londres dedicados às Ciências Humanas, Direito e Psicoterapia, nosso estúdio une o rigor arquitetônico europeu a três décadas de alta marcenaria brasileira."}
                  </p>
                  <p>
                    {locale === "en"
                      ? "Together with master joiner Márcia Ribeiro in Salvador and operations director Mariana Figueiredo, we execute every residence from initial spatial psychology diagnosis to millimetric turnkey installation."
                      : "Ao lado da mestre em marcenaria Márcia Ribeiro em Salvador e da diretora executiva Mariana Figueiredo, conduzimos cada residência do diagnóstico espacial à entrega final sob medida."}
                  </p>
                </div>

                <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-umber/90 pt-1">
                  {locale === "en"
                    ? "— A THREE-DECADE FAMILY LINEAGE"
                    : "— TRÊS DÉCADAS DE TRADIÇÃO FAMILIAR"}
                </p>

                <div className="pt-2">
                  <Link
                    href="/studio"
                    className="inline-flex items-center gap-2 border-b border-espresso/45 pb-1 text-[11px] uppercase tracking-[0.24em] text-espresso hover:text-bronze hover:border-bronze transition-colors"
                  >
                    <span>{locale === "en" ? "Read More" : "Saiba Mais"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.4. LATEST PROJECTS (Sophie Paterson Layout: Title "Latest Projects" + 3 clickable projects with their own images) */}
      <section className="bg-white py-24 lg:py-32 px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto space-y-14">
          <div className="text-center space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-[0.14em] uppercase text-espresso">
              {locale === "en" ? "Latest Projects" : "Projetos Recentes"}
            </h2>
            <div className="w-12 h-[1px] bg-bronze/60 mx-auto" />
          </div>

          {/* 3 Selected Projects Grid */}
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

      {/* 2.6. FINAL CALL-TO-ACTION SECTION (1508 Interiors Approach: Full-width image + "Every Space Has A Story. Let's Discover Yours" + "Begin Your Story") */}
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
