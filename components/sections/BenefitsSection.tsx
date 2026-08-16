import { UserCheck, Building2, ShieldCheck, HeartHandshake } from 'lucide-react';
import { FadeUp } from '@/components/animations/FadeUp';
import { StaggerContainer, StaggerItem } from '@/components/animations/StaggerContainer';

export function BenefitsSection() {
  const benefits = [
    {
      icon: UserCheck,
      title: 'Atendimento Personalizado',
      description: 'Entendemos suas necessidades específicas para encontrar o imóvel ideal com total discrição.',
    },
    {
      icon: Building2,
      title: 'Imóveis Selecionados',
      description: 'As melhores oportunidades do mercado residencial com rigorosa curadoria arquitetônica e jurídica.',
    },
    {
      icon: ShieldCheck,
      title: 'Transparência Total',
      description: 'Negociações claras, documentação auditada e segurança patrimonial do início ao fim.',
    },
    {
      icon: HeartHandshake,
      title: 'Pós-Venda Dedicado',
      description: 'Acompanhamento completo, suporte com cartórios e consultoria contínua mesmo após a negociação.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 mb-3 block">
            Por que a Ville Imóveis
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-navy-900 font-normal">
            Excelência e exclusividade em cada detalhe da sua jornada
          </h2>
        </FadeUp>

        <StaggerContainer
          staggerChildren={0.15}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <StaggerItem key={index} className="flex flex-col items-start p-6 rounded-2xl bg-offwhite/50 border border-gray-100/60 hover:bg-white hover:border-gold-300/60 hover:shadow-premium transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-gold-100/70 border border-gold-300/40 text-gold-600 flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-white group-hover:scale-105 transition-all duration-300">
                  <Icon className="w-7 h-7 stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3 group-hover:text-gold-600 transition-colors duration-200">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-light">
                  {benefit.description}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
