'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Home, MapPin, Tag, DollarSign } from 'lucide-react';
import { CITIES, PROPERTY_TYPES, PURPOSES, PRICE_RANGES } from '@/data/properties';
import { PropertyType, PropertyCity, PropertyPurpose } from '@/types/property';

interface PropertySearchProps {
  initialType?: string;
  initialPurpose?: string;
  initialCity?: string;
  initialPrice?: string;
  onFilterChange?: (filters: {
    type: string;
    purpose: string;
    city: string;
    priceRangeIndex: number;
  }) => void;
  isInline?: boolean;
}

export function PropertySearch({
  initialType = 'Todos',
  initialPurpose = 'Comprar',
  initialCity = 'Todas',
  initialPrice = '0',
  onFilterChange,
  isInline = false,
}: PropertySearchProps) {
  const router = useRouter();
  const [type, setType] = useState<string>(initialType);
  const [purpose, setPurpose] = useState<string>(initialPurpose);
  const [city, setCity] = useState<string>(initialCity);
  const [priceIndex, setPriceIndex] = useState<number>(Number(initialPrice) || 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (onFilterChange) {
      onFilterChange({
        type,
        purpose,
        city,
        priceRangeIndex: priceIndex,
      });
    } else {
      // Navigate to /imoveis with query params
      const params = new URLSearchParams();
      if (type !== 'Todos') params.set('type', type);
      if (purpose) params.set('purpose', purpose);
      if (city !== 'Todas') params.set('city', city);
      if (priceIndex > 0) params.set('price', priceIndex.toString());

      router.push(`/imoveis?${params.toString()}`);
    }
  };

  return (
    <div
      className={`w-full ${
        isInline
          ? 'bg-white p-6 sm:p-8 rounded-2xl shadow-premium border border-gray-100'
          : 'bg-navy-950/85 backdrop-blur-xl p-4 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-white/15 shadow-2xl text-white'
      }`}
    >
      {/* Purpose Tabs (Comprar / Alugar) */}
      <div className="flex items-center gap-2 mb-5">
        {PURPOSES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setPurpose(item);
              if (onFilterChange) {
                onFilterChange({ type, purpose: item, city, priceRangeIndex: priceIndex });
              }
            }}
            className={`px-5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
              purpose === item
                ? 'bg-gold-500 text-white shadow-gold'
                : isInline
                ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                : 'bg-white/10 text-gray-300 hover:bg-white/15 hover:text-white'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <form onSubmit={handleSearch}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-end">
          {/* Property Type */}
          <div>
            <label
              className={`block text-xs font-medium uppercase tracking-wider mb-1.5 flex items-center gap-1.5 ${
                isInline ? 'text-gray-600' : 'text-gray-300'
              }`}
            >
              <Home className="w-3.5 h-3.5 text-gold-400" />
              Tipo de Imóvel
            </label>
            <div className="relative">
              <select
                value={type}
                onChange={(e) => {
                  setType(e.target.value);
                  if (onFilterChange) {
                    onFilterChange({ type: e.target.value, purpose, city, priceRangeIndex: priceIndex });
                  }
                }}
                className={`w-full px-3.5 py-3 rounded-xl text-sm transition-colors appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-400 ${
                  isInline
                    ? 'bg-gray-50 border border-gray-200 text-navy-900 focus:bg-white'
                    : 'bg-navy-900/90 border border-white/15 text-white focus:border-gold-400'
                }`}
              >
                {PROPERTY_TYPES.map((t) => (
                  <option key={t} value={t} className="text-navy-900 bg-white">
                    {t}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gold-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* City */}
          <div>
            <label
              className={`block text-xs font-medium uppercase tracking-wider mb-1.5 flex items-center gap-1.5 ${
                isInline ? 'text-gray-600' : 'text-gray-300'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-gold-400" />
              Localização
            </label>
            <div className="relative">
              <select
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  if (onFilterChange) {
                    onFilterChange({ type, purpose, city: e.target.value, priceRangeIndex: priceIndex });
                  }
                }}
                className={`w-full px-3.5 py-3 rounded-xl text-sm transition-colors appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-400 ${
                  isInline
                    ? 'bg-gray-50 border border-gray-200 text-navy-900 focus:bg-white'
                    : 'bg-navy-900/90 border border-white/15 text-white focus:border-gold-400'
                }`}
              >
                {CITIES.map((c) => (
                  <option key={c} value={c} className="text-navy-900 bg-white">
                    {c}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gold-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Price Range */}
          <div>
            <label
              className={`block text-xs font-medium uppercase tracking-wider mb-1.5 flex items-center gap-1.5 ${
                isInline ? 'text-gray-600' : 'text-gray-300'
              }`}
            >
              <DollarSign className="w-3.5 h-3.5 text-gold-400" />
              Faixa de Preço
            </label>
            <div className="relative">
              <select
                value={priceIndex}
                onChange={(e) => {
                  const idx = Number(e.target.value);
                  setPriceIndex(idx);
                  if (onFilterChange) {
                    onFilterChange({ type, purpose, city, priceRangeIndex: idx });
                  }
                }}
                className={`w-full px-3.5 py-3 rounded-xl text-sm transition-colors appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-400 ${
                  isInline
                    ? 'bg-gray-50 border border-gray-200 text-navy-900 focus:bg-white'
                    : 'bg-navy-900/90 border border-white/15 text-white focus:border-gold-400'
                }`}
              >
                {PRICE_RANGES.map((range, index) => (
                  <option key={index} value={index} className="text-navy-900 bg-white">
                    {range.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gold-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider bg-gold-500 hover:bg-gold-600 text-white shadow-gold hover:shadow-gold-hover hover:-translate-y-0.5 transition-all duration-300 border border-gold-400/40 active:scale-95 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Buscar Imóveis</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
