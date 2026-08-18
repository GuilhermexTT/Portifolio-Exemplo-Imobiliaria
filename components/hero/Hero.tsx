'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { ScrollExpand } from '@/components/hero/ScrollExpand';
import { SplitText } from '@/components/ui/SplitText';

export function Hero() {
  return (
    <>
      {/* MOBILE HERO: Exact design from the reference screenshot */}
      <section className="relative md:hidden w-full h-[100svh] min-h-[580px] flex flex-col justify-end overflow-hidden">
        {/* Background Image */}
        <Image
          src="/imagens/2.png"
          alt="Mansão contemporânea Ville Imóveis"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Gradient Scrim for perfect text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07131F]/90 via-[#07131F]/30 to-transparent pointer-events-none" />

        {/* Content Container */}
        <div className="relative z-10 px-6 pb-9 flex flex-col items-start w-full max-w-sm">
          {/* Headline */}
          <h1 className="font-serif text-[34px] leading-[1.12] text-white font-normal tracking-tight mb-2 text-left">
            Encontre os imóveis <br />
            dos seus <span className="text-[#C9953D] italic font-serif">sonhos</span>
          </h1>

          {/* Subtitle */}
          <p className="text-[13.5px] leading-snug text-gray-200 font-normal mb-5 max-w-[275px] text-left">
            Imóveis selecionados para transformar seus planos em novos começos.
          </p>

          {/* CTA Button */}
          <Link
            href="/imoveis"
            className="w-full flex items-center justify-center min-h-[52px] px-6 rounded-2xl bg-[#C9953D] active:bg-[#b08132] text-white font-bold text-sm tracking-wider uppercase shadow-lg transition-colors text-center"
          >
            VER IMÓVEIS
          </Link>
        </div>
      </section>

      {/* DESKTOP HERO: Preserved ScrollExpand experience */}
      <div className="hidden md:block">
        <ScrollExpand
          src="/imagens/casa-melhorada.png"
          alt="Mansão contemporânea Ville Imóveis"
          startWidth={50}
          startHeight={48}
          startRadius={24}
          endRadius={0}
          mediaZoom={1.12}
          scrollDistance={0.95}
          holdDistance={0.45}
          smoothing={0.16}
          overlayScrim={0.15}
          scrollHintText="Role para explorar"
          initialContent={
            <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
              <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold-400/30 mb-3 sm:mb-5">
                <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
                  Ville Imóveis
                </span>
              </div>

              <SplitText
                text="Expanda seus horizontes"
                tag="h1"
                className="font-serif text-2xl sm:text-5xl lg:text-6xl font-normal text-white tracking-tight leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]"
                delay={40}
                duration={0.6}
                splitType="chars"
                from={{ opacity: 0, y: 25 }}
                to={{ opacity: 1, y: 0 }}
                textAlign="center"
                highlightWord="horizontes"
                highlightClassName="text-gold-400 italic font-serif"
              />

              <p className="hidden md:block mt-3 sm:mt-4 text-sm sm:text-base text-gray-200 font-light tracking-wide max-w-lg drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                A curadoria imobiliária de alto padrão que redefine o seu conceito de exclusividade.
              </p>
            </div>
          }
          expandedContent={({ isExpanded }) => (
            <div className="flex flex-col items-start text-left max-w-xl lg:max-w-2xl w-full">
              {/* 1. Badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={isExpanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-950/40 backdrop-blur-md border border-gold-400/30 mb-5 lg:mb-6 shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                  Curadoria de Alto Padrão
                </span>
              </motion.div>

              {/* 2. Headline with SplitText */}
              <SplitText
                text="Encontre os imóveis dos seus sonhos"
                tag="h2"
                className="font-serif text-5xl lg:text-7xl font-normal text-white tracking-tight leading-[1.1] mb-4 lg:mb-5 drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] text-left"
                delay={35}
                duration={0.6}
                splitType="chars"
                from={{ opacity: 0, y: 30 }}
                to={{ opacity: 1, y: 0 }}
                textAlign="left"
                highlightWord="sonhos"
                highlightClassName="text-gold-400 italic font-serif"
                trigger={isExpanded}
              />

              {/* 3. Supporting Text */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={isExpanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-base lg:text-lg text-white/85 leading-relaxed font-normal mb-7 lg:mb-8 max-w-lg drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
              >
                Imóveis selecionados para transformar seus planos em novos começos.
              </motion.p>

              {/* 4. Single Principal CTA */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={isExpanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="w-auto"
              >
                <Link
                  href="/imoveis"
                  className="inline-flex items-center justify-center gap-4 min-h-[56px] px-8 py-4 rounded-2xl text-sm font-semibold uppercase tracking-wider bg-gold-500 hover:bg-gold-600 active:bg-gold-700 text-white shadow-gold hover:shadow-gold-hover hover:-translate-y-0.5 transition-all duration-300 border border-gold-400/40 group cursor-pointer"
                >
                  <span>Ver Imóveis</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </motion.div>
            </div>
          )}
        />
      </div>
    </>
  );
}
