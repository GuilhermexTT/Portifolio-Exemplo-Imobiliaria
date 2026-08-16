'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ChevronRight, Home as HomeIcon, MessageSquare } from 'lucide-react';
import { FadeUp } from '@/components/animations/FadeUp';

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Comprar',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate luxury submission delay
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        interest: 'Comprar',
        message: '',
      });
    }, 1200);
  };

  return (
    <div className="bg-white min-h-screen pt-24 sm:pt-28">
      {/* Internal Hero & Breadcrumb */}
      <div className="bg-offwhite py-12 sm:py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-gold-600 flex items-center gap-1 transition-colors">
                <HomeIcon className="w-3.5 h-3.5" />
                <span>Início</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-navy-900 font-semibold">Contato</span>
            </nav>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 mb-2 block">
                ATENDIMENTO EXCLUSIVO
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-normal text-navy-900 tracking-tight leading-tight">
                Vamos conversar sobre o seu{' '}
                <span className="text-gold-600 italic font-serif">próximo imóvel?</span>
              </h1>
            </div>
          </FadeUp>
        </div>
      </div>

      {/* Main 45/55 Layout Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (45%): Contact Info & Vertical Luxury Image */}
          <div className="lg:col-span-5 space-y-8">
            <FadeUp>
              <p className="text-gray-600 font-light leading-relaxed text-base sm:text-lg">
                Nossa equipe de especialistas está pronta para entender o seu momento de vida ou estratégia de investimento e apresentar as melhores soluções com total discrição e sigilo.
              </p>
            </FadeUp>

            {/* Direct Contact Cards */}
            <FadeUp delay={0.15}>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-offwhite border border-gray-100/80">
                  <div className="w-11 h-11 rounded-lg bg-gold-100 text-gold-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider block">
                      Endereço
                    </span>
                    <p className="text-sm font-semibold text-navy-900 mt-0.5">
                      Av. Paulista, 1000 — Jardins / Bela Vista<br />
                      São Paulo — SP, 01310-100
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-offwhite border border-gray-100/80">
                  <div className="w-11 h-11 rounded-lg bg-gold-100 text-gold-600 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider block">
                      Telefone & WhatsApp
                    </span>
                    <a
                      href="tel:11999999999"
                      className="text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors mt-0.5 block"
                    >
                      (11) 99999-9999
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-offwhite border border-gray-100/80">
                  <div className="w-11 h-11 rounded-lg bg-gold-100 text-gold-600 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider block">
                      E-mail Institucional
                    </span>
                    <a
                      href="mailto:contato@villeimoveis.com.br"
                      className="text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors mt-0.5 block"
                    >
                      contato@villeimoveis.com.br
                    </a>
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* Vertical Luxury Interior Photography */}
            <FadeUp delay={0.3}>
              <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <Image
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
                  alt="Living de alto padrão com vista urbana e iluminação natural"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white">
                    <p className="text-xs font-light text-gold-300 uppercase tracking-wider">Atendimento Presencial</p>
                    <p className="font-serif text-base font-semibold">Salas privativas com hora marcada</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right Column (55%): Interactive Contact Form */}
          <div className="lg:col-span-7">
            <FadeUp delay={0.2}>
              <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-2xl border border-gray-100/90 relative overflow-hidden">
                <div className="mb-8">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-900 mb-2">
                    Envie uma mensagem
                  </h2>
                  <p className="text-gray-600 text-sm font-light">
                    Preencha os campos abaixo e nosso consultor especializado responderá prontamente.
                  </p>
                </div>

                {status === 'success' ? (
                  <div className="py-12 px-6 text-center bg-gold-50/60 rounded-2xl border border-gold-300/60">
                    <div className="w-16 h-16 rounded-full bg-gold-500 text-white flex items-center justify-center mx-auto mb-4 shadow-gold">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-navy-900 mb-2">
                      Mensagem enviada com sucesso!
                    </h3>
                    <p className="text-gray-600 text-sm max-w-md mx-auto mb-6">
                      Agradecemos seu contato. Um de nossos consultores dedicados entrará em contato em até 2 horas úteis.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-6 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider bg-navy-900 text-white hover:bg-navy-950 transition-colors"
                    >
                      Enviar nova mensagem
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Interest Type */}
                    <div>
                      <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-2">
                        Qual é o seu objetivo?
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {['Comprar', 'Alugar', 'Vender / Avaliar'].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setFormData({ ...formData, interest: opt })}
                            className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all ${
                              formData.interest === opt
                                ? 'bg-navy-900 text-white font-semibold shadow-sm'
                                : 'bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Name */}
                    <div>
                      <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-1.5">
                        Nome Completo <span className="text-gold-600">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ex: Roberto Almeida"
                        className="w-full px-4 py-3 rounded-xl text-sm bg-gray-50 border border-gray-200 text-navy-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400 transition-all"
                      />
                    </div>

                    {/* Email & Phone in 2 cols */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-1.5">
                          E-mail <span className="text-gold-600">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="seuemail@exemplo.com"
                          className="w-full px-4 py-3 rounded-xl text-sm bg-gray-50 border border-gray-200 text-navy-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-1.5">
                          Telefone / WhatsApp <span className="text-gold-600">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="(11) 99999-9999"
                          className="w-full px-4 py-3 rounded-xl text-sm bg-gray-50 border border-gray-200 text-navy-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400 transition-all"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-medium text-gray-700 uppercase tracking-wider mb-1.5">
                        Mensagem ou detalhes do imóvel que procura
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Descreva bairros de preferência, quantidade de quartos, faixa de valor ou código de algum imóvel que tenha gostado..."
                        className="w-full px-4 py-3 rounded-xl text-sm bg-gray-50 border border-gray-200 text-navy-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400 transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold uppercase tracking-wider bg-gold-500 hover:bg-gold-600 text-white shadow-gold hover:shadow-gold-hover hover:-translate-y-0.5 transition-all duration-300 border border-gold-400/40 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {status === 'loading' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Enviando mensagem...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Enviar Mensagem</span>
                        </>
                      )}
                    </button>

                    <p className="text-[11px] text-gray-400 text-center font-light mt-3">
                      Seus dados estão protegidos de acordo com a LGPD e nunca serão compartilhados com terceiros.
                    </p>
                  </form>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </div>
  );
}
