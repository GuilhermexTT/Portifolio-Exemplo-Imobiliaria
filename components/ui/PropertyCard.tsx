'use client';

import Image from 'next/image';
import { Property } from '@/types/property';
import { Bed, Bath, Car, Maximize2, MapPin, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { PropertyModal } from '@/components/ui/PropertyModal';

interface PropertyCardProps {
  property: Property;
  priority?: boolean;
}

export function PropertyCard({ property, priority = false }: PropertyCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setIsModalOpen(true)}
        className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100/80 shadow-premium hover:shadow-premium-hover transition-all duration-300 hover:-translate-y-1.5 cursor-pointer"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
          <Image
            src={property.image}
            alt={property.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={priority}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Gradient Overlay on Image */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-black/10 opacity-70 group-hover:opacity-80 transition-opacity duration-300" />

          {/* Badge */}
          <div className="absolute top-4 left-4 z-10">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider backdrop-blur-md shadow-sm ${
                property.purpose === 'Comprar'
                  ? 'bg-navy-900/85 text-white border border-white/20'
                  : 'bg-gold-500/90 text-white border border-gold-300/30'
              }`}
            >
              {property.badge || (property.purpose === 'Comprar' ? 'À venda' : 'Para alugar')}
            </span>
          </div>

          {/* Property Type Badge */}
          <div className="absolute top-4 right-4 z-10">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/40 text-white/90 backdrop-blur-md border border-white/10">
              {property.type}
            </span>
          </div>

          {/* Price overlay on image bottom */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white z-10">
            <div>
              <span className="text-xs text-white/80 block uppercase tracking-wider font-light">Valor</span>
              <span className="text-xl font-bold font-serif text-white drop-shadow-sm">
                {property.priceFormatted}
              </span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gold-500 text-white flex items-center justify-center transform translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 shadow-md">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Content Container */}
        <div className="flex flex-col flex-1 p-5 sm:p-6 justify-between">
          <div>
            {/* Location */}
            <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold-500 shrink-0" />
              <span className="truncate">
                {property.neighborhood} — {property.city}/{property.state}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-serif text-lg font-semibold text-navy-900 line-clamp-1 group-hover:text-gold-600 transition-colors duration-200">
              {property.title}
            </h3>

            {/* Description excerpt */}
            <p className="mt-2 text-xs text-gray-600 line-clamp-2 leading-relaxed font-normal">
              {property.description}
            </p>
          </div>

          {/* Specs Divider & Info */}
          <div className="mt-5 pt-4 border-t border-gray-100">
            <div className="grid grid-cols-4 gap-2 text-center text-gray-600">
              {property.bedrooms > 0 ? (
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-1 text-xs text-gray-400 mb-0.5">
                    <Bed className="w-3.5 h-3.5 text-gold-500" />
                  </div>
                  <span className="text-xs font-semibold text-navy-900">{property.bedrooms}</span>
                  <span className="text-[10px] text-gray-600">dorm.</span>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <span className="text-xs font-semibold text-navy-900">—</span>
                  <span className="text-[10px] text-gray-600">dorm.</span>
                </div>
              )}

              {property.suites > 0 ? (
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-1 text-xs text-gray-400 mb-0.5">
                    <Bath className="w-3.5 h-3.5 text-gold-500" />
                  </div>
                  <span className="text-xs font-semibold text-navy-900">{property.suites}</span>
                  <span className="text-[10px] text-gray-600">suítes</span>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <span className="text-xs font-semibold text-navy-900">—</span>
                  <span className="text-[10px] text-gray-600">suítes</span>
                </div>
              )}

              {property.parkingSpots > 0 ? (
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-1 text-xs text-gray-400 mb-0.5">
                    <Car className="w-3.5 h-3.5 text-gold-500" />
                  </div>
                  <span className="text-xs font-semibold text-navy-900">{property.parkingSpots}</span>
                  <span className="text-[10px] text-gray-600">vagas</span>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <span className="text-xs font-semibold text-navy-900">—</span>
                  <span className="text-[10px] text-gray-600">vagas</span>
                </div>
              )}

              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-xs text-gray-400 mb-0.5">
                  <Maximize2 className="w-3.5 h-3.5 text-gold-500" />
                </div>
                <span className="text-xs font-semibold text-navy-900">{property.area}</span>
                <span className="text-[10px] text-gray-600">m²</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal with complete property details and direct contact action */}
      <PropertyModal
        property={property}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
