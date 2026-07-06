import Script from 'next/script'
import type { ReactNode } from 'react'

export default function PackEmprendedorLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* Google tag (gtag.js) */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=AW-18088007608"
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'AW-18088007608');
        `}
      </Script>

      {/* Event snippet for conversion tracking */}
      <Script id="gtag-conversion" strategy="afterInteractive">
        {`
          gtag('event', 'conversion', {
            'send_to': 'AW-18088007608/8ZHpCLPrp6AcELivhLFD',
            'value': 5000.0,
            'currency': 'ARS'
          });
        `}
      </Script>

      {children}
    </>
  )
}
