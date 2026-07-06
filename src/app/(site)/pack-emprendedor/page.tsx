'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import ContactModal from '@/components/Home/ContactModal'
import Portfolio from '@/components/SharedComponent/portfollio'
import { getImgPath } from '@/utils/image'

export default function PackEmprendedorPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const PACK_TITLE = 'Quiero mi Pack Emprendedor'

  const features = [
    { icon: 'mdi:web', title: 'Diseño web personalizado', desc: 'Diseño único adaptado a tu marca.' },
    { icon: 'mdi:layers-outline', title: 'Hasta 5 secciones', desc: 'Inicio, servicios, sobre mí, contacto, etc.' },
    { icon: 'mdi:cellphone', title: 'Web 100% adaptable', desc: 'Se ve perfecta en todos los dispositivos.' },
    { icon: 'mdi:whatsapp', title: 'Botón de WhatsApp', desc: 'Comunicación directa con tus clientes.' },
    { icon: 'mdi:form-select', title: 'Formulario de contacto', desc: 'Recibe consultas directamente en tu mail.' },
    { icon: 'mdi:earth', title: 'Dominio + Hosting', desc: '1 año incluido para que no te preocupes.' },
    { icon: 'mdi:google-analytics', title: 'Optimización básica', desc: 'Configuración inicial para buscadores.' },
  ]

  const steps = [
    { number: 1, title: 'Nos contactás', desc: 'Hablamos de tu idea y necesidades.' },
    { number: 2, title: 'Definimos tu proyecto', desc: 'Te asesoramos y planificamos el contenido.' },
    { number: 3, title: 'Diseñamos tu web', desc: 'Creamos tu sitio y te mostramos los avances.' },
    { number: 4, title: 'Publicamos y listo', desc: 'Tu web online.' },
  ]

  return (
    <div className="bg-white dark:bg-darklight text-midnight_text dark:text-white pt-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32 mobileTop hero-bg">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                PACK EMPRENDEDOR
              </span>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                Diseñamos la web que tu negocio necesita
              </h1>
              <p className="text-lg white-text mb-8 max-w-lg">
                Por solo $200.000 pesos, finales.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="fire px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all transform hover:scale-105"
                >
                  ¡Quiero mi Pack Emprendedor!
                  <Icon icon="mdi:arrow-right" className="text-xl" />
                </button>

              </div>
              <div className="flex flex-wrap gap-6 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <Icon icon="mdi:truck-delivery-outline" className="text-primary text-xl" />
                  Entrega en 5 días
                </div>
                <div className="flex items-center gap-2">
                  <Icon icon="mdi:shield-check-outline" className="text-primary text-xl" />
                  Incluye 1 año de dominio .com y hosting
                </div>

              </div>
            </div>
            <div className="relative" data-aos="fade-left">
              <div className="relative z-10">
                <Image
                  src={getImgPath('/images/hero/hero-image.webp')}
                  alt="Pack Emprendedor"
                  width={600}
                  height={400}
                />
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Identificado Section */}
      <section className="py-20 bg-section dark:bg-darkmode/50">
        <div className="container mx-auto px-4 max-w-6xl text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">¿Te sentís identificado?</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>
        <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: 'mdi:clock-outline', title: 'No sabés por dónde empezar', desc: 'Es complicado y no tenés tiempo para aprender.' },
            { icon: 'mdi:tools', title: 'Herramientas complicadas', desc: 'Probás cosas que no funcionan o son muy caras.' },
            { icon: 'mdi:currency-usd-off', title: 'Presupuestos carísimos', desc: 'Te cotizan páginas que están fuera de tu alcance.' },
            { icon: 'mdi:close-circle-outline', title: 'Terminás sin hacer nada', desc: 'Y tu negocio sigue sin estar en internet.' },
          ].map((item, idx) => (
            <div key={idx} className="p-8 bg-white dark:bg-darklight rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon icon={item.icon} className="text-2xl text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="container mx-auto px-4 max-w-4xl mt-16 text-center">
          <div className="bg-primary/5 border border-primary/10 p-10 rounded-3xl relative">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">Nosotros lo hacemos fácil</h3>
            <p className="text-lg text-secondary dark:text-gray-300">
              Con nuestro Pack Emprendedor tenés tu web profesional, lista para atraer clientes y hacer crecer tu negocio.
            </p>
            <Icon icon="mdi:curved-arrow" className="absolute -bottom-10 -right-5 text-6xl text-primary rotate-12 hidden lg:block" />
          </div>
        </div>
      </section>

      {/* Qué incluye Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">¿Qué incluye el Pack Emprendedor?</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>
        <div className="container mx-auto px-4 max-w-5xl flex flex-wrap justify-center gap-y-12 gap-x-10">
          {features.map((feature, idx) => (
            <div key={idx} className="text-center group w-44 md:w-48">
              <div className="w-16 h-16 bg-gray-50 dark:bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/10 transition-colors">
                <Icon icon={feature.icon} className="text-3xl text-primary" />
              </div>
              <h3 className="font-bold mb-2">{feature.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <Portfolio />
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl text-center mb-20">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Así es nuestro proceso</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>
        <div className="container mx-auto px-4 max-w-6xl relative">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-primary/10 -translate-y-1/2 -z-10" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, idx) => (
              <div key={idx} className="text-center group">
                <div className="relative mb-8">
                  <div className="w-16 h-16 bg-white dark:bg-darklight border-2 border-primary rounded-full flex items-center justify-center mx-auto text-primary font-bold text-xl relative z-10 group-hover:bg-primary group-hover:text-white transition-all">
                    {step.number}
                  </div>
                  {idx < steps.length - 1 && (
                    <Icon icon="mdi:chevron-right" className="hidden lg:block absolute top-1/2 -right-10 text-primary/30 text-3xl -translate-y-1/2" />
                  )}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Final CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="bg-fire p-10 lg:p-20 rounded-[3rem] text-center text-white relative overflow-hidden border">
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6 finalCta">Tu negocio merece algo mejor que un link de Instagram</h2>
              <p className="text-lg lg:text-xl text-white/70 mb-10 max-w-2xl mx-auto finalCta2">
                Una web profesional, hecha a tu medida,  sin que tengas que aprender nada raro.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className=" fire hover:bg-yellow-300 text-midnight_text px-10 py-4 rounded-xl font-bold flex items-center gap-2 transition-all transform hover:scale-105"
                >
                  Quiero el Pack Emprendedor
                  <Icon icon="mdi:arrow-right" />
                </button>

              </div>
            </div>
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-1" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -z-1" />
          </div>
        </div>
      </section>

      {/* Bottom Badges */}
      <div className="py-10 border-t border-gray-100 dark:border-white/5 bg-section dark:bg-darkmode/30">
        <div className="container mx-auto px-4 max-w-6xl grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: 'mdi:truck-fast-outline', title: 'Entrega rápida', desc: 'de 5 a 7 días' },
            { icon: 'mdi:shield-check', title: 'Garantía de satisfacción', desc: '100% asegurado' },
            { icon: 'mdi:headset', title: 'Soporte y asesoramiento', desc: 'Siempre presentes' },
            { icon: 'mdi:image-outline', title: 'Diseños modernos', desc: 'Rápidos y seguros' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <Icon icon={item.icon} className="text-3xl text-primary/50" />
              <div>
                <p className="font-bold text-sm leading-none mb-1">{item.title}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={PACK_TITLE}
        defaultAsunto={PACK_TITLE}
        variant="pack"
      />
    </div>
  )
}
