'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { getImgPath } from '@/utils/image'
import toast, { Toaster } from 'react-hot-toast'
import ShinyText from '@/components/TextAnimations/ShinyText'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'

const Contactform = () => {
  // useGoogleReCaptcha puede retornar undefined si no hay provider o site key
  const { executeRecaptcha } = useGoogleReCaptcha() || {}

  const [loading, setLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    mensaje: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validar campos obligatorios
    if (!formData.nombre || !formData.apellido || !formData.email || !formData.mensaje) {
      toast.error('Por favor completa todos los campos obligatorios')
      return
    }

    setLoading(true)

    try {
      // Obtener token de reCAPTCHA si está disponible
      let recaptchaToken: string | undefined
      if (executeRecaptcha) {
        try {
          recaptchaToken = await executeRecaptcha('submit_contact_form')
        } catch (error) {
          console.error('Error obteniendo token de reCAPTCHA:', error)
          // En desarrollo, continuar sin token si no está configurado
          if (process.env.NODE_ENV === 'production') {
            toast.error('Error de verificación de seguridad. Por favor intenta nuevamente.')
            setLoading(false)
            return
          }
        }
      }

      const response = await fetch('/api/consultas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: formData.nombre,
          apellido: formData.apellido,
          email: formData.email,
          telefono: formData.telefono,
          mensaje: formData.mensaje,
          recaptchaToken,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('Consulta enviada correctamente')
        setIsSuccess(true)
        setFormData({
          nombre: '',
          apellido: '',
          email: '',
          telefono: '',
          mensaje: ''
        })
        // Reset success state after 5 seconds
        setTimeout(() => {
          setIsSuccess(false)
        }, 5000)
      } else {
        toast.error(data.error || 'Error al enviar la consulta')
        setIsSuccess(false)
      }
    } catch (error) {
      toast.error('Error de conexión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id='contact' className='overflow-x-hidden bg-darkmode dark:bg-darklight'>
      <div className='container mx-auto max-w-6xl px-4'>
        <div className='grid md:grid-cols-12 grid-cols-1 md:gap-7 gap-0'>
          <div
            className='row-start-1 col-start-1 row-end-2 md:col-end-13 col-end-12 mx-auto text-center flex flex-col items-center'
            data-aos='fade-left'
            data-aos-delay='200'
            data-aos-duration='1000'>
            <div className='flex gap-2 items-center justify-start'>
              <span className='w-3 h-3 rounded-full bg-success'></span>
              <span className='font-medium text-white'>
                Construimos todo tipo de soluciones web
              </span>
            </div>
            <h2 className='sm:text-4xl text-[28px] leading-tight font-bold text-white py-12'>
              <ShinyText 
                text="Hablemos sobre tu proyecto y llevémoslo al siguiente nivel."
                gradientColors={['#2F73F2', '#C0D5FB', '#2F73F2']}
                duration={3}
              />
            </h2>
            <div className='grid grid-cols-12 pb-12 border-b border-dark_border gap-6'>
              <div className='col-span-6'>
                <span className='text-white/50 text-lg'>Teléfono</span>
                <p className='bg-transparent border-0 text-white text-lg'>
                  112-565-7495
                </p>
              </div>
              <div className='col-span-6'>
                <span className='text-white/50 text-lg'>Ubicación</span>
                <p className='bg-transparent border-0 text-white text-lg'>
                  Buenos Aires, Argentina
                </p>
              </div>
            </div>
            <div className='pt-12 hidden md:block'>
              <p className='text-white/50 pb-4 text-base'>Confianza de</p>
              <div className='flex items-center flex-wrap md:gap-14 gap-7 logos'>
                <Image
                  src={getImgPath('/images/elebe.svg')}
                  alt='Google-pay'
                  width={100}
                  height={20}
                  style={{ width: 'auto', height: 'auto' }}
                  quality={100}
                  className='w_f max-w-28 w-full h-5'
                />
                <Image
                  src={getImgPath('/images/tanamin.svg')}
                  alt='play-juction'
                  width={100}
                  height={20}
                  style={{ width: 'auto', height: 'auto' }}
                  quality={100}
                  className='w_f max-w-24 w-full h-6'
                />
                <Image
                  src={getImgPath('/images/rank.svg')}
                  alt='stripe'
                  width={150}
                  height={50}
                  style={{ width: '200px', height: 'auto' }}
                  quality={100}
                  className='w_f max-w-14 w-full h-6'
                />
                <Image
                  src={getImgPath('/images/littleblue.svg')}
                  alt='wise'
                  width={100}
                  height={20}
                  style={{ width: 'auto', height: 'auto' }}
                  quality={100}
                  className='w_f max-w-16 w-full h-4'
                />
              </div>
            </div>
          </div>
         
        </div>
      </div>
    </section>
  )
}

export default Contactform
