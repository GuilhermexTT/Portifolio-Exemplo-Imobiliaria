import { Hero } from '@/components/sections/Hero';
import { BenefitsSection } from '@/components/sections/BenefitsSection';
import { FeaturedProperties } from '@/components/sections/FeaturedProperties';
import { AboutPreview } from '@/components/sections/AboutPreview';
import { CTASection } from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero with 90vh, photo, editorial headline and floating search */}
      <Hero />

      {/* 2. Benefits with 4 columns, golden icons and ample negative space */}
      <BenefitsSection />

      {/* 3. Featured Properties (3 luxury cards with specs and hover micro-interactions) */}
      <FeaturedProperties />

      {/* 4. Institutional 50/50 section with photo and animated metrics */}
      <AboutPreview />

      {/* 5. High-conversion Navy CTA banner */}
      <CTASection />
    </>
  );
}
