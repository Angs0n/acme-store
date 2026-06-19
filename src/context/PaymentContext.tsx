'use client'

import React, { createContext, useContext, useState } from 'react'
import { useCart } from './CartContext'
import { useRouter } from 'next/navigation'

interface PaymentContextType {
  initializePayment: (email: string, amount: number, metadata?: any) => void
  isProcessing: boolean
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined)

const PAYSTACK_PUBLIC_KEY = 'pk_test_86cbdd45d702b5356ffbab54a7b1a0f3a55f5086'

export function PaymentProvider({ children }: { children: React.ReactNode }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const { clearCart, items } = useCart()
  const router = useRouter()

  const initializePayment = (email: string, amount: number, metadata?: any) => {
    setIsProcessing(true)

    if (typeof window !== 'undefined' && (window as any).PaystackPop) {
      openPaystackModal(email, amount, metadata)
      return
    }

    const script = document.createElement('script')
    script.src = 'https://js.paystack.co/v1/inline.js'
    script.async = true
    
    script.onload = () => {
      openPaystackModal(email, amount, metadata)
    }
    
    script.onerror = () => {
      setIsProcessing(false)
      alert('Failed to load payment gateway. Please check your internet connection and try again.')
    }
    
    document.body.appendChild(script)
  }

  const openPaystackModal = (email: string, amount: number, metadata?: any) => {
    const handler = (window as any).PaystackPop.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email: email,
      amount: Math.round(amount * 100), 
      currency: 'NGN',
      ref: `ACME-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      metadata: {
        custom_fields: [
          {
            display_name: 'Customer Name',
            variable_name: 'customer_name',
            value: `${metadata?.firstName || ''} ${metadata?.lastName || ''}`
          },
          {
            display_name: 'Phone',
            variable_name: 'phone',
            value: metadata?.phone || 'N/A'
          },
          {
            display_name: 'Order Items',
            variable_name: 'order_items',
            value: items.map(item => `${item.product.name} (${item.size}, ${item.color.name}) x${item.quantity}`).join(' | ')
          },
          {
            display_name: 'Shipping Method',
            variable_name: 'shipping_method',
            value: metadata?.shippingMethod || 'Standard'
          }
        ]
      },
      callback: function(response: any) {
        // Payment successful!
        console.log('Payment successful:', response)
        
        const orderId = response.reference
        
        // Save order details
        localStorage.setItem('lastOrder', JSON.stringify({
          id: orderId,
          items: items,
          total: amount,
          paymentRef: response.reference,
          transaction: response.trans,
          status: 'confirmed',
          date: new Date().toISOString(),
          customer: {
            name: `${metadata?.firstName || ''} ${metadata?.lastName || ''}`,
            email: email,
            phone: metadata?.phone || ''
          }
        }))
        
        clearCart()
        setIsProcessing(false)
        
        // Redirect to success page
        router.push(`/order-success?orderId=${orderId}&reference=${response.reference}&status=success`)
      },
      onClose: function() {
        // Customer closed the payment modal
        console.log('Payment window closed by user')
        setIsProcessing(false)
        alert('Payment was not completed. Your items are still in the cart.')
      }
    })
    
    handler.openIframe()
  }

  return (
    <PaymentContext.Provider value={{ initializePayment, isProcessing }}>
      {children}
    </PaymentContext.Provider>
  )
}

export const usePayment = () => {
  const context = useContext(PaymentContext)
  if (!context) throw new Error('usePayment must be used within PaymentProvider')
  return context
}