import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Sparkles, HeartHandshake, Lock, ArrowRight, CheckCircle2, ChevronRight, Home as HomeIcon } from 'lucide-react';
import { FadeUp } from '@/components/animations/FadeUp';
import { StaggerContainer, StaggerItem } from '@/components/animations/StaggerContainer';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { CTASection } from '@/components/sections/CTASection';

export const metadata = {
  title: 'Sobre Nós | Ville Imóveis',
  description:
    'Conheça a história da Ville Imóveis, nossa equipe de consultores especializados e nossos valores de transparência, excelência e segurança patrimonial.',
};

export default function SobrePage() {
  const values = [
    {
      icon: ShieldCheck,
      title: 'Transparência',
      description: 'Clareza absoluta em cada negociação, com relatórios jurídicos detalhados e sem custos ocultos.',
    },
    {
      icon: Sparkles,
      title: 'Excelência',
      description: 'Padrão estético rigoroso e curadoria minuciosa para garantir apenas imóveis de alto valor percebido.',
    },
    {
      icon: HeartHandshake,
      title: 'Proximidade',
      description: 'Atendimento consultivo e humanizado. Entendemos seus objetivos para desenhar soluções sob medida.',
    },
    {
      icon: Lock,
      title: 'Segurança',
      description: 'Assessoria jurídica própria, análise documental completa e blindagem contratual em cada etapa.',
    },
  ];

  return (
    <div className="bg-white min-h-screen pt-24 sm:pt-28">
      {/* Internal Hero & Breadcrumb */}
      <div className="bg-offwhite py-12 sm:py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-gold-600 flex items-center gap-1 transition-colors">
                <HomeIcon className="w-3.5 h-3.5" />
                <span>Início</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-navy-900 font-semibold">Sobre Nós</span>
            </nav>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 mb-3 block">
                SOBRE NÓS
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-navy-900 tracking-tight leading-tight">
                Conectando pessoas aos{' '}
                <span className="text-gold-600 italic font-serif">melhores lugares</span>.
              </h1>
            </div>
          </FadeUp>
        </div>
      </div>

      {/* Main 50/50 Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Story & Authority Stats */}
          <div className="lg:col-span-6 space-y-6">
            <FadeUp>
              <h2 className="font-serif text-2xl sm:text-3xl text-navy-900 font-normal">
                Uma trajetória construída sobre confiança, arquitetura e discrição.
              </h2>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div className="space-y-4 text-gray-600 font-light leading-relaxed text-base sm:text-lg">
                <p>
                  A <strong className="font-semibold text-navy-900">Ville Imóveis</strong> nasceu com o propósito de transformar a experiência de comprar, vender ou alugar um imóvel. Unimos conhecimento profundo de mercado, atendimento próximo e tecnologia para oferecer oportunidades selecionadas com segurança e transparência.
                </p>
                <p>
                  Acreditamos que um imóvel não é apenas uma estrutura física, mas o palco onde novas histórias de vida e investimentos patrimoniais sólidos acontecem. Por isso, cada propriedade em nosso portfólio passa por um rigoroso processo de avaliação estética e documental.
                </p>
                <p>
                  Nossos consultores possuem formação multidisciplinar nas áreas de direito imobiliário, arquitetura e finanças, garantindo uma assessoria completa e personalizada do primeiro contato até o fechamento.
                </p>
              </div>
            </FadeUp>

            {/* Metrics */}
            <FadeUp delay={0.3}>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
                <div>
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-gold-600 block">
                    +<AnimatedCounter value={500} />
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider mt-1 block">
                    Imóveis vendidos
                  </span>
                </div>

                <div>
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-gold-600 block">
                    +<AnimatedCounter value={300} />
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider mt-1 block">
                    Clientes satisfeitos
                  </span>
                </div>

                <div>
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-gold-600 block">
                    +<AnimatedCounter value={10} />
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider mt-1 block">
                    Anos de experiência
                  </span>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right Column: Sophisticated Office Image */}
          <div className="lg:col-span-6 relative">
            <FadeUp delay={0.2}>
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85"
                  alt="Sede corporativa sofisticada da Ville Imóveis"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-navy-950/90 text-white backdrop-blur-md border border-gold-500/30">
                  <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold block mb-1">
                    Sede Institucional
                  </span>
                  <p className="font-serif text-lg text-white">
                    Av. Paulista, 1000 — Jardins / Bela Vista, São Paulo
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-offwhite py-20 sm:py-28 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 mb-3 block">
              Nossos Pilares
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-navy-900 font-normal">
              Nossos Valores
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mt-3 font-light">
              Princípios fundamentais que orientam cada uma das nossas interações e consultorias.
            </p>
          </FadeUp>

          <StaggerContainer
            staggerChildren={0.12}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={index}>
                  <div className="h-full flex flex-col justify-between p-8 rounded-2xl bg-white border border-gray-100 shadow-premium hover:shadow-premium-hover hover:border-gold-300/80 transition-all duration-300 group">
                    <div>
                      <div className="w-14 h-14 rounded-2xl bg-gold-100/70 border border-gold-300/40 text-gold-600 flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-white transition-colors duration-300">
                        <Icon className="w-7 h-7 stroke-[1.5]" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3 group-hover:text-gold-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>

      {/* CTA Final */}
      <CTASection />
    </div>
  );
}
