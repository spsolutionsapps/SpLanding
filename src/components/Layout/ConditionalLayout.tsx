'use client'
import Header from './Header'
import ScrollToTop from '@/components/ScrollToTop'
import Aoscompo from '@/utils/aos'
import WhatsAppFloatingButton from '@/components/Common/WhatsAppFloatingButton'

export default function ConditionalLayout({ children }: { children: React.ReactNode }) {
  return (
    <Aoscompo>
      <Header />
      {children}
      {/* <Footer /> */}
      <ScrollToTop />
      <WhatsAppFloatingButton />
    </Aoscompo>
  )
}

