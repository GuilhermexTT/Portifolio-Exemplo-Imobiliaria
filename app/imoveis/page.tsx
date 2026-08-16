'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { PROPERTIES, PRICE_RANGES } from '@/data/properties';
import { PropertyCard } from '@/components/ui/PropertyCard';
import { PropertySearch } from '@/components/sections/PropertySearch';
import { StaggerContainer, StaggerItem } from '@/components/animations/StaggerContainer';
import { FadeUp } from '@/components/animations/FadeUp';
import { ChevronRight, Home as HomeIcon, SlidersHorizontal, RefreshCw } from 'lucide-react';
import { CTASection } from '@/components/sections/CTASection';

function ImoveisContent() {
  const searchParams = useSearchParams();

  // Read query params if arriving from Home search bar
  const paramType = searchParams.get('type') || 'Todos';
  const paramPurpose = searchParams.get('purpose') || 'Comprar';
  const paramCity = searchParams.get('city') || 'Todas';
  const paramPrice = searchParams.get('price') || '0';

  const [filters, setFilters] = useState({
    type: paramType,
    purpose: paramPurpose,
    city: paramCity,
    priceRangeIndex: Number(paramPrice) || 0,
  });

  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'area-desc'>('default');

  // Filter properties based on state
  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((item) => {
      // Filter by Type
      if (filters.type !== 'Todos' && item.type !== filters.type) {
        return false;
      }
      // Filter by Purpose
      if (filters.purpose && item.purpose !== filters.purpose) {
        return false;
      }
      // Filter by City
      if (filters.city !== 'Todas' && item.city !== filters.city) {
        return false;
      }
      // Filter by Price Range
      const range = PRICE_RANGES[filters.priceRangeIndex];
      if (range) {
        if (item.price < range.min || item.price > range.max) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'area-desc') return b.area - a.area;
      return 0;
    });
  }, [filters, sortBy]);

  const resetFilters = () => {
    setFilters({
      type: 'Todos',
      purpose: 'Comprar',
      city: 'Todas',
      priceRangeIndex: 0,
    });
    setSortBy('default');
  };

  return (
    <div className="bg-white min-h-screen pt-24 sm:pt-28">
      {/* Internal Hero & Breadcrumb */}
      <div className="bg-offwhite py-12 sm:py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <FadeUp>
            <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-gold-600 flex items-center gap-1 transition-colors">
                <HomeIcon className="w-3.5 h-3.5" />
                <span>Início</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-navy-900 font-semibold">Imóveis</span>
            </nav>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 mb-2 block">
                  Portfólio Exclusivo
                </span>
                <h1 className="font-serif text-3xl sm:text-5xl font-normal text-navy-900 tracking-tight">
                  Nossos Imóveis
                </h1>
              </div>
              <p className="text-sm sm:text-base text-gray-600 max-w-md font-light">
                Descubra residências singulares selecionadas para clientes que valorizam arquitetura, conforto e localização privilegiada.
              </p>
            </div>
          </FadeUp>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Filter Section */}
        <div className="mb-10">
          <PropertySearch
            initialType={filters.type}
            initialPurpose={filters.purpose}
            initialCity={filters.city}
            initialPrice={filters.priceRangeIndex.toString()}
            isInline={true}
            onFilterChange={(newFilters) => setFilters(newFilters)}
          />
        </div>

        {/* Results Bar & Sorting */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-gray-100">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="font-semibold text-navy-900">{filteredProperties.length}</span>
            <span>{filteredProperties.length === 1 ? 'imóvel encontrado' : 'imóveis encontrados'}</span>
            {(filters.type !== 'Todos' || filters.city !== 'Todas' || filters.priceRangeIndex !== 0) && (
              <button
                onClick={resetFilters}
                className="ml-3 inline-flex items-center gap-1 text-xs text-gold-600 hover:text-gold-700 font-medium transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                Limpar filtros
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-gold-500" />
              Ordenar por:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs font-medium py-2 px-3 bg-gray-50 border border-gray-200 rounded-lg text-navy-900 focus:outline-none focus:ring-1 focus:ring-gold-500 cursor-pointer"
            >
              <option value="default">Destaques da curadoria</option>
              <option value="price-asc">Menor valor</option>
              <option value="price-desc">Maior valor</option>
              <option value="area-desc">Maior metragem</option>
            </select>
          </div>
        </div>

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <StaggerContainer
            key={`${filters.type}-${filters.purpose}-${filters.city}-${filters.priceRangeIndex}-${sortBy}`}
            staggerChildren={0.08}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProperties.map((property, idx) => (
              <StaggerItem key={property.id}>
                <PropertyCard property={property} priority={idx < 3} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          /* Empty State */
          <div className="text-center py-20 bg-offwhite/50 rounded-2xl border border-dashed border-gray-200 p-8">
            <div className="w-16 h-16 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center mx-auto mb-4">
              <HomeIcon className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-navy-900 mb-2">
              Nenhum imóvel encontrado com esses filtros
            </h3>
            <p className="text-gray-600 text-sm max-w-md mx-auto mb-6">
              Tente alterar os filtros de busca ou fale diretamente com a nossa equipe para solicitar uma busca personalizada off-market.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-navy-900 text-white hover:bg-navy-950 transition-colors"
              >
                Resetar Filtros
              </button>
              <Link
                href="/contato"
                className="px-6 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-gold-500 text-white hover:bg-gold-600 transition-colors shadow-gold"
              >
                Solicitar Busca Personalizada
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* CTA Final */}
      <CTASection />
    </div>
  );
}

export default function ImoveisPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white">
          <div className="w-10 h-10 border-4 border-gold-400 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ImoveisContent />
    </Suspense>
  );
}
