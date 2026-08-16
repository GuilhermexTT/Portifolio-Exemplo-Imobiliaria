import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, Building, Users } from 'lucide-react';
import { FadeUp } from '@/components/animations/FadeUp';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

export function AboutPreview() {
  return (
    <section className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with floating badge */}
          <div className="lg:col-span-6 relative">
            <FadeUp>
              <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                <Image
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                  alt="Escritório sofisticado da Ville Imóveis"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
              </div>
            </FadeUp>

            {/* Floating Experience Card */}
            <div className="absolute -bottom-6 -right-4 sm:bottom-6 sm:right-6 bg-navy-950/95 text-white p-5 sm:p-6 rounded-2xl shadow-2xl border border-gold-500/30 backdrop-blur-md max-w-[240px]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gold-500/20 border border-gold-400/40 text-gold-400 flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-serif text-2xl font-bold text-gold-400 block leading-tight">
                    100%
                  </span>
                  <span className="text-[11px] text-gray-300 uppercase tracking-wider font-light">
                    Auditoria Jurídica
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Institutional Story & Metrics */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <FadeUp delay={0.1}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-50 border border-gold-300/60 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-gold-700">
                    QUEM SOMOS
                  </span>
                </div>
              </FadeUp>

              <FadeUp delay={0.2}>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy-900 font-normal leading-tight tracking-tight">
                  Mais do que imóveis, encontramos lugares para{' '}
                  <span className="text-gold-600 italic">novas histórias</span>.
                </h2>
              </FadeUp>

              <FadeUp delay={0.3}>
                <p className="mt-6 text-base sm:text-lg text-gray-600 leading-relaxed font-light">
                  A Ville Imóveis foi fundada com o compromisso de elevar o padrão do mercado imobiliário brasileiro. Combinamos atendimento humanizado e exclusivo a uma rigorosa inteligência de mercado para conectar clientes exigentes aos endereços mais cobiçados.
                </p>
              </FadeUp>
            </div>

            {/* Metrics Counters */}
            <FadeUp delay={0.4}>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                <div>
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 block text-gold-600">
                    +<AnimatedCounter value={500} />
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider mt-1 block">
                    Imóveis vendidos
                  </span>
                </div>

                <div>
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 block text-gold-600">
                    +<AnimatedCounter value={300} />
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider mt-1 block">
                    Clientes satisfeitos
                  </span>
                </div>

                <div>
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 block text-gold-600">
                    +<AnimatedCounter value={10} />
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider mt-1 block">
                    Anos de mercado
                  </span>
                </div>
              </div>
            </FadeUp>

            {/* Button */}
            <FadeUp delay={0.5}>
              <Link
                href="/sobre"
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl text-sm font-semibold uppercase tracking-wider bg-gold-500 hover:bg-gold-600 text-white shadow-gold hover:shadow-gold-hover hover:-translate-y-0.5 transition-all duration-300 border border-gold-400/40 group cursor-pointer"
              >
                <span>Conheça nossa história</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
