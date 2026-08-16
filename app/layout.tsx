import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ville Imóveis | Imóveis de Médio e Alto Padrão em São Paulo',
  description:
    'Encontre o imóvel dos seus sonhos com a Ville Imóveis. Curadoria de excelência em casas em condomínio, coberturas duplex e apartamentos sofisticados em São Paulo e região.',
  keywords: [
    'imobiliária de luxo',
    'imóveis de alto padrão são paulo',
    'cobertura duplex moema',
    'casas alphaville',
    'apartamentos itaim bibi',
    'ville imóveis',
  ],
  authors: [{ name: 'Ville Imóveis' }],
  openGraph: {
    title: 'Ville Imóveis | Encontre o Imóvel dos Seus Sonhos',
    description:
      'Curadoria especializada em imóveis de médio e alto padrão. Atendimento privativo, segurança jurídica e as melhores oportunidades.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Ville Imóveis',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-white text-charcoal selection:bg-gold-500 selection:text-white">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
