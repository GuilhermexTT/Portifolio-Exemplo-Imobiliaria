'use client';

import { Property } from '@/types/property';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, Bed, Bath, Car, Maximize2, MapPin, Check, Phone, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';

interface PropertyModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
}

export function PropertyModal({ property, isOpen, onClose }: PropertyModalProps) {
  const [activeImage, setActiveImage] = useState(property.image);

  if (!isOpen) return null;

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Olá! Tenho interesse no imóvel "${property.title}" (${property.priceFormatted}) localizado em ${property.neighborhood}, ${property.city}. Gostaria de mais informações!`
    );
    window.open(`https://wa.me/5511999999999?text=${text}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="overflow-y-auto p-0">
            {/* Main Image */}
            <div className="relative aspect-[16/9] w-full bg-gray-900">
              <Image
                src={activeImage}
                alt={property.title}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase bg-gold-500 text-white shadow-md">
                  {property.badge || (property.purpose === 'Comprar' ? 'À venda' : 'Para alugar')}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-navy-900/80 text-white backdrop-blur-md">
                  {property.type}
                </span>
              </div>
            </div>

            {/* Gallery Thumbnails if available */}
            {property.gallery && property.gallery.length > 1 && (
              <div className="flex gap-2 p-3 bg-gray-50 border-b border-gray-100 overflow-x-auto">
                {property.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                      activeImage === img ? 'border-gold-500 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={img} alt={`Foto ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Modal Body */}
            <div className="p-6 sm:p-8">
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-gray-100 pb-6">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-gold-600 mb-1">
                    <MapPin className="w-4 h-4" />
                    <span>{property.neighborhood} — {property.city}/{property.state}</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-900">
                    {property.title}
                  </h2>
                </div>
                <div className="sm:text-right">
                  <span className="text-xs text-gray-500 block uppercase tracking-wider">Valor do Imóvel</span>
                  <span className="text-2xl sm:text-3xl font-bold font-serif text-navy-900">
                    {property.priceFormatted}
                  </span>
                  {(property.condoFee || property.iptu) && (
                    <div className="text-xs text-gray-500 mt-1 flex sm:justify-end gap-3">
                      {property.condoFee && <span>Cond: {property.condoFee}</span>}
                      {property.iptu && <span>IPTU: {property.iptu}</span>}
                    </div>
                  )}
                </div>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-gray-100">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-offwhite">
                  <div className="w-10 h-10 rounded-lg bg-gold-100 flex items-center justify-center text-gold-600">
                    <Bed className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 block">Dormitórios</span>
                    <span className="font-semibold text-navy-900">{property.bedrooms > 0 ? property.bedrooms : 'N/A'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-offwhite">
                  <div className="w-10 h-10 rounded-lg bg-gold-100 flex items-center justify-center text-gold-600">
                    <Bath className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 block">Suítes</span>
                    <span className="font-semibold text-navy-900">{property.suites > 0 ? property.suites : 'N/A'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-offwhite">
                  <div className="w-10 h-10 rounded-lg bg-gold-100 flex items-center justify-center text-gold-600">
                    <Car className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 block">Vagas de garagem</span>
                    <span className="font-semibold text-navy-900">{property.parkingSpots > 0 ? property.parkingSpots : 'N/A'}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-offwhite">
                  <div className="w-10 h-10 rounded-lg bg-gold-100 flex items-center justify-center text-gold-600">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 block">Área privativa</span>
                    <span className="font-semibold text-navy-900">{property.area} m²</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="py-6 border-b border-gray-100">
                <h3 className="font-serif text-lg font-semibold text-navy-900 mb-2">Sobre este imóvel</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{property.description}</p>
              </div>

              {/* Features List */}
              {property.features && property.features.length > 0 && (
                <div className="py-6 border-b border-gray-100">
                  <h3 className="font-serif text-lg font-semibold text-navy-900 mb-3">Diferenciais e comodidades</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {property.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                        <div className="w-4 h-4 rounded-full bg-gold-100 text-gold-600 flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions Footer */}
              <div className="pt-6 flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={handleWhatsApp}
                  variant="gold"
                  size="lg"
                  className="flex-1"
                  icon={<MessageSquare className="w-5 h-5" />}
                >
                  Tenho interesse via WhatsApp
                </Button>
                <Button
                  href="/contato"
                  variant="navy"
                  size="lg"
                  className="flex-1"
                  icon={<Phone className="w-4 h-4" />}
                >
                  Agendar Visita Exclusiva
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
