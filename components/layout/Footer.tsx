import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white border-t border-navy-800/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-14 border-b border-navy-800/80">
          {/* Col 1: Brand */}
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-navy-900 border border-gold-500/40 shrink-0 overflow-hidden">
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-gold-400 shrink-0"
                  style={{ width: '20px', height: '20px', minWidth: '20px', minHeight: '20px' }}
                >
                  <path d="M3 21H21" stroke="#C9953D" strokeWidth="1.75" strokeLinecap="round" />
                  <path d="M5 21V7L12 3L19 7V21" stroke="#C9953D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9 21V12H15V21" stroke="#C9953D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif tracking-[0.25em] text-lg font-bold text-white uppercase">
                  Ville
                </span>
                <span className="text-[9px] tracking-[0.35em] uppercase font-light text-gold-400 -mt-1 font-sans">
                  Imóveis
                </span>
              </div>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Especialistas em propriedades de médio e alto padrão em São Paulo e região metropolitana. Curadoria de excelência para quem busca sofisticação, segurança e valorização patrimonial.
            </p>

            <div className="pt-2">
              <span className="text-xs text-gold-400 font-semibold tracking-wider uppercase block mb-1">
                CRECI 12345-J
              </span>
              <span className="text-xs text-gray-500">Imobiliária credenciada e auditada</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white tracking-wide mb-5 flex items-center gap-2">
              <span className="w-2 h-[2px] bg-gold-400" />
              Navegação
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/imoveis" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Nossos Imóveis
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Fale Conosco
                </Link>
              </li>
              <li>
                <Link href="/imoveis?purpose=Comprar" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Imóveis para Comprar
                </Link>
              </li>
              <li>
                <Link href="/imoveis?purpose=Alugar" className="text-gray-400 hover:text-gold-400 transition-colors">
                  Imóveis para Alugar
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white tracking-wide mb-5 flex items-center gap-2">
              <span className="w-2 h-[2px] bg-gold-400" />
              Atendimento
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span className="leading-relaxed">
                  Av. Paulista, 1000 — Bela Vista<br />
                  São Paulo — SP, 01310-100
                </span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="tel:11999999999" className="hover:text-gold-400 transition-colors">
                  (11) 99999-9999
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="mailto:contato@villeimoveis.com.br" className="hover:text-gold-400 transition-colors">
                  contato@villeimoveis.com.br
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Social & Schedule */}
          <div>
            <h4 className="font-serif text-base font-semibold text-white tracking-wide mb-5 flex items-center gap-2">
              <span className="w-2 h-[2px] bg-gold-400" />
              Conecte-se
            </h4>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Acompanhe lançamentos exclusivos e bastidores da arquitetura nas nossas redes.
            </p>
            <div className="flex items-center gap-3 mb-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-navy-900 border border-navy-700 text-gray-300 hover:text-gold-400 hover:border-gold-500/50 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-navy-900 border border-navy-700 text-gray-300 hover:text-gold-400 hover:border-gold-500/50 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-navy-900 border border-navy-700 text-gray-300 hover:text-gold-400 hover:border-gold-500/50 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            <div className="p-3.5 rounded-xl bg-navy-900/80 border border-navy-800 text-xs text-gray-400">
              <span className="text-white font-medium block mb-1">Horário de Atendimento</span>
              Segunda a Sexta: 08h às 19h<br />
              Sábado: 09h às 15h
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <div>
            © 2026 Ville Imóveis. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-1 text-gray-400">
            <span>Desenvolvido por</span>
            <a
              href="https://adisea.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-400 hover:text-gold-300 hover:underline transition-colors"
            >
              Adisea
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
