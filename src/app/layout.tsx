import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import { WishlistProvider } from '@/context/WishlistContext'
import { PaymentProvider } from '@/context/PaymentContext'
import { Navbar } from '@/components/Navbar'
import { CartDrawer } from '@/components/CartDrawer'

export const metadata: Metadata = {
  title: 'ACME STORE | Premium Collection',
  description: 'Discover premium products for the modern lifestyle',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0A0A0A] text-white">
        <CartProvider>
          <WishlistProvider>
            <PaymentProvider>
              <Navbar />
              <CartDrawer />
              <main className="min-h-screen">{children}</main>
            </PaymentProvider>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  )
}