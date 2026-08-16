import { PROPERTIES } from '@/data/properties';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StaggerContainer, StaggerItem } from '@/components/animations/StaggerContainer';
import { FadeUp } from '@/components/animations/FadeUp';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function FeaturedProperties() {
  // Grab top 3 featured properties
  const featured = PROPERTIES.slice(0, 3);

  return (
    <section className="py-20 sm:py-28 bg-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="OPORTUNIDADES EXCLUSIVAS"
          title={
            <>
              Imóveis em <span className="text-gold-600 italic">destaque</span>
            </>
          }
          subtitle="Uma seleção especial de oportunidades residenciais para você encontrar seu próximo endereço de alto padrão."
        />

        {/* 3 Featured Cards Grid */}
        <StaggerContainer
          staggerChildren={0.15}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featured.map((property, idx) => (
            <StaggerItem key={property.id}>
              <PropertyCard property={property} priority={idx === 0} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA to all properties */}
        <FadeUp delay={0.4} className="mt-14 sm:mt-16 text-center">
          <Link
            href="/imoveis"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-sm font-semibold uppercase tracking-wider bg-navy-900 hover:bg-navy-950 text-white shadow-premium hover:shadow-premium-hover hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer"
          >
            <span>Ver todos os imóveis disponíveis</span>
            <ArrowRight className="w-4 h-4 text-gold-400 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </FadeUp>
      </div>
    </section>
  );
}
