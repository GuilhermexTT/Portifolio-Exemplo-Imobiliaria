export type PropertyType = 'Casa' | 'Apartamento' | 'Cobertura' | 'Studio' | 'Terreno';
export type PropertyPurpose = 'Comprar' | 'Alugar';
export type PropertyCity = 'São Paulo' | 'Barueri' | 'Campinas' | 'Osasco' | 'Santana de Parnaíba';

export interface Property {
  id: string;
  title: string;
  slug: string;
  type: PropertyType;
  purpose: PropertyPurpose;
  price: number;
  priceFormatted: string;
  condoFee?: string;
  iptu?: string;
  neighborhood: string;
  city: PropertyCity;
  state: string;
  bedrooms: number;
  suites: number;
  bathrooms: number;
  parkingSpots: number;
  area: number; // in m²
  featured: boolean;
  image: string;
  gallery: string[];
  description: string;
  features: string[];
  badge?: string;
}
