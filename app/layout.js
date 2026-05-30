import { Bebas_Neue, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CartProvider from '@/components/CartProvider'

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
})

export const metadata = {
  title: 'PIMBA — Urban Culture. Dark Music. Raw Style.',
  description: 'PIMBA is an urban culture brand rooted in dark techno, rap, and raw street aesthetics.',
  openGraph: {
    title: 'PIMBA',
    description: 'Urban Culture. Dark Music. Raw Style.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bebas.variable} ${spaceGrotesk.variable}`}>
      <body>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
