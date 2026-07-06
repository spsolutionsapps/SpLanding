'use client'

import React, { useState } from 'react'
import ShinyText from '@/components/TextAnimations/ShinyText'
import { Icon } from '@iconify/react'
import ContactModal from '@/components/Home/ContactModal'

const planFeatures = [
  { text: 'Diseño responsive de landing page', icon: 'solar:monitor-smartphone-bold-duotone' },
  { text: 'Galería de imágenes / productos', icon: 'solar:gallery-bold-duotone' },
  { text: 'Formulario de contacto', icon: 'solar:letter-bold-duotone' },
  { text: 'Redes sociales integradas', icon: 'solar:share-circle-bold-duotone' },
  { text: 'Link a WhatsApp', icon: 'solar:chat-round-dots-bold-duotone' },
  { text: 'Dominio .com.ar y hosting incluidos', icon: 'solar:global-bold-duotone' },
  { text: 'Certificado SSL + Cuentas de correo', icon: 'solar:shield-check-bold-duotone' },
]

const PACK_TITLE = 'Quiero el Pack Emprendedor'

export default function PackEmprendedor() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section
      id="pack-emprendedor"
      className="pack-no-aos-mobile scroll-mt-24 md:pb-24 pb-16 pt-16 emprendedor-section"
    >
      {/* Decorative blobs */}
      <div className="pack-blob pack-blob--1" aria-hidden="true" />
      <div className="pack-blob pack-blob--2" aria-hidden="true" />

      <div className="container mx-auto max-w-6xl px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center pt-7 md:pt-12 pb-12 md:pb-0">
          {/* Column 1: Title and subtitle */}
          <div className="order-1">
            <div
              className="no-aos-mobile inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-300 mb-6"
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-duration="1000"
            >
              <Icon icon="solar:fire-bold-duotone" className="w-4 h-4 text-orange-400" />
              Ideal para emprendedores
            </div>

            <h2
              className="no-aos-mobile sm:text-4xl text-[28px] leading-tight font-bold text-white md:text-left text-center"
              data-aos="fade-up"
              data-aos-delay="200"
              data-aos-duration="1000"
            >
              <ShinyText
                text="El punto de partida digital que tu negocio necesita."
                gradientColors={['#963010', '#e85d04', '#ff8c00', '#963010']}
                duration={3}
              />
            </h2>
            <p
              className="no-aos-mobile text-white/60 text-lg mt-5 md:text-left text-center leading-relaxed"
              data-aos="fade-up"
              data-aos-delay="300"
              data-aos-duration="1000"
            >
              La solución integral para emprendedores que buscan comenzar con una presencia{' '}
              <strong className="text-orange-300/90">web profesional</strong>, completa y lista desde el día uno.
            </p>

            {/* Trust badges */}
            <div
              className="no-aos-mobile flex flex-wrap items-center gap-4 mt-8 md:justify-start justify-center"
              data-aos="fade-up"
              data-aos-delay="400"
              data-aos-duration="1000"
            >
              <div className="flex items-center gap-2 text-sm text-white/50">
                <Icon icon="solar:verified-check-bold" className="w-5 h-5 text-green-400" />
                Sin mensualidades
              </div>
              <div className="flex items-center gap-2 text-sm text-white/50">
                <Icon icon="solar:clock-circle-bold" className="w-5 h-5 text-blue-400" />
                Entrega rápida
              </div>
              <div className="flex items-center gap-2 text-sm text-white/50">
                <Icon icon="solar:headphones-round-bold" className="w-5 h-5 text-purple-400" />
                Soporte incluido
              </div>
            </div>
          </div>

          {/* Column 2: Premium Card */}
          <div
            className="order-2 max-w-md md:max-w-full mx-auto md:mx-0 relative"
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-duration="1000"
          >
            <div className="pack-card-premium rounded-2xl overflow-hidden flex flex-col h-full">
              {/* Ribbon */}
              <div className="ribbon absolute -top-2 -right-2 h-40 w-40 overflow-hidden before:absolute before:top-0 before:left-0 before:border-4 before:border-light dark:before:border-dark after:absolute after:right-0 after:bottom-0 after:border-4 after:border-light dark:after:border-dark rounded-md z-20">
                <div className="absolute bgRibbon -right-14 top-[43px] w-60 rotate-45 bg-light dark:bg-dark py-2.5 text-center text-white shadow-md text-sm font-semibold tracking-wide">
                  Destacado
                </div>
              </div>

              {/* Card inner glow line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

              <div className="p-8 md:p-10 flex flex-col flex-1 relative z-10">
                {/* Header */}
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-700 flex items-center justify-center shadow-lg shadow-orange-900/30">
                    <Icon icon="solar:rocket-2-bold-duotone" className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">Pack Emprendedor</h3>
                </div>
                <p className="text-white/50 text-sm mb-8 ml-[52px]">
                  Ideal para dar tus primeros pasos en la web
                </p>

                {/* Price */}
                <div className="mb-8">
                  <span className="pack-price-gradient text-5xl font-extrabold block tracking-tight">
                    $200.000
                  </span>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-white/40 text-xs uppercase tracking-wider">ARS</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="text-white/40 text-xs">Pago único – Sin mensualidades</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

                {/* Features */}
                <ul className="space-y-4 mb-10 flex-1">
                  {planFeatures.map((feature, index) => (
                    <li
                      key={index}
                      className="pack-feature-item flex items-center gap-3 text-white/85"
                    >
                      <span
                        className="pack-check-icon flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                        aria-hidden
                      >
                        <Icon icon={feature.icon} className="w-4 h-4 text-white" />
                      </span>
                      <span className="text-sm">{feature.text}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="pack-cta-btn block w-full text-center py-4 px-6 rounded-xl font-bold text-white text-base border-0 cursor-pointer"
                >
                  🚀 Quiero el Pack Emprendedor!
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={PACK_TITLE}
        defaultAsunto={PACK_TITLE}
        variant="pack"
      />
    </section>
  )
}
