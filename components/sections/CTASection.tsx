import Link from 'next/link';
import { MessageSquare, PhoneCall, ArrowRight, Shield } from 'lucide-react';
import { FadeUp } from '@/components/animations/FadeUp';

export function CTASection() {
  return (
    <section className="relative py-24 sm:py-32 bg-navy-950 text-white overflow-hidden">
      {/* Background Architectural Texture & Subtle Glows */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#C9953D_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-navy-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeUp>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-gold-400/30 text-gold-300 text-xs font-semibold uppercase tracking-[0.2em] mb-6 backdrop-blur-md">
            <Shield className="w-3.5 h-3.5 text-gold-400" />
            <span>Consultoria Personalizada</span>
          </div>
        </FadeUp>

        <FadeUp delay={0.15}>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-tight tracking-tight text-white mb-6">
            Seu próximo imóvel pode estar mais perto do que você imagina.
          </h2>
        </FadeUp>

        <FadeUp delay={0.3}>
          <p className="text-gray-300 text-base sm:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-10">
            Conte para nossa equipe de consultores o que você procura e receba uma curadoria privativa de oportunidades sob medida para o seu momento.
          </p>
        </FadeUp>

        <FadeUp delay={0.45}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20um%20especialista%20da%20Ville%20Im%C3%B3veis%20sobre%20im%C3%B3veis%20de%20alto%20padr%C3%A3o."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-sm font-semibold uppercase tracking-wider bg-gold-500 hover:bg-gold-600 text-white shadow-gold hover:shadow-gold-hover hover:-translate-y-0.5 transition-all duration-300 border border-gold-400/40 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Falar com um Especialista</span>
            </a>

            <Link
              href="/contato"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm font-medium tracking-wide bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 hover:border-white/40 transition-all duration-300"
            >
              <span>Enviar Mensagem</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
