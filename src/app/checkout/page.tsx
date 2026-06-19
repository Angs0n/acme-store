'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import { usePayment } from '@/context/PaymentContext'
import { useRouter } from 'next/navigation'
import { ChevronRight, CreditCard, Truck, User, Check, Shield, Smartphone } from 'lucide-react'

interface CheckoutForm {
  firstName: string
  lastName: string
  email: string
  phone: string
  country: string
  state: string
  city: string
  street: string
  postalCode: string
}

export default function CheckoutPage() {
  const { items, subtotal, tax, shipping, totalPrice } = useCart()
  const { initializePayment, isProcessing } = usePayment()
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [shippingMethod, setShippingMethod] = useState('standard')
  const [couponCode, setCouponCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [form, setForm] = useState<CheckoutForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: 'Nigeria',
    state: '',
    city: '',
    street: '',
    postalCode: ''
  })

  const handleInputChange = (field: keyof CheckoutForm, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleApplyCoupon = () => {
    // Test coupon codes
    if (couponCode.toUpperCase() === 'ACME10') {
      setDiscount(subtotal * 0.1)
      alert('10% discount applied!')
    } else if (couponCode.toUpperCase() === 'WELCOME20') {
      setDiscount(subtotal * 0.2)
      alert('20% discount applied!')
    } else {
      alert('Invalid coupon code')
    }
  }

  const shippingCost = shippingMethod === 'express' ? 25 : shippingMethod === 'pickup' ? 0 : 10
  const grandTotal = subtotal + shippingCost + tax - discount

  const handlePaystackPayment = () => {
    if (!form.email || !form.firstName || !form.lastName) {
      alert('Please fill in your details')
      return
    }
    
    initializePayment(form.email, grandTotal, {
      firstName: form.firstName,
      lastName: form.lastName,
      phone: form.phone,
      shippingMethod,
    })
  }

  const steps = [
    { number: 1, title: 'Customer', icon: User },
    { number: 2, title: 'Shipping', icon: Truck },
    { number: 3, title: 'Delivery', icon: ChevronRight },
    { number: 4, title: 'Payment', icon: CreditCard },
  ]

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Checkout Form */}
          <div className="lg:col-span-2">
            {/* Steps Progress */}
            <div className="flex items-center justify-between mb-12">
              {steps.map((s) => (
                <div key={s.number} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                    step > s.number ? 'bg-green-500 border-green-500' :
                    step === s.number ? 'border-blue-500 bg-blue-500/10' :
                    'border-[#262626]'
                  }`}>
                    {step > s.number ? (
                      <Check className="w-5 h-5 text-white" />
                    ) : (
                      <s.icon className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  <span className="ml-2 hidden sm:block text-sm text-gray-400">{s.title}</span>
                  {s.number < 4 && <div className="w-12 sm:w-24 h-0.5 mx-2 bg-[#262626]" />}
                </div>
              ))}
            </div>

            {/* Step 1: Customer Information */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-2xl font-bold">Customer Information</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">First Name *</label>
                    <input
                      type="text"
                      value={form.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="w-full px-4 py-3 bg-[#171717] border border-[#262626] rounded-lg text-white focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Last Name *</label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="w-full px-4 py-3 bg-[#171717] border border-[#262626] rounded-lg text-white focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-4 py-3 bg-[#171717] border border-[#262626] rounded-lg text-white focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full px-4 py-3 bg-[#171717] border border-[#262626] rounded-lg text-white focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700"
                  disabled={!form.firstName || !form.lastName || !form.email || !form.phone}
                >
                  Continue
                </button>
              </div>
            )}

            {/* Step 2: Shipping Address */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-2xl font-bold">Shipping Address</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Country</label>
                    <input
                      type="text"
                      value={form.country}
                      onChange={(e) => handleInputChange('country', e.target.value)}
                      className="w-full px-4 py-3 bg-[#171717] border border-[#262626] rounded-lg text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">State</label>
                    <input
                      type="text"
                      value={form.state}
                      onChange={(e) => handleInputChange('state', e.target.value)}
                      className="w-full px-4 py-3 bg-[#171717] border border-[#262626] rounded-lg text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">City</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      className="w-full px-4 py-3 bg-[#171717] border border-[#262626] rounded-lg text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Postal Code</label>
                    <input
                      type="text"
                      value={form.postalCode}
                      onChange={(e) => handleInputChange('postalCode', e.target.value)}
                      className="w-full px-4 py-3 bg-[#171717] border border-[#262626] rounded-lg text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Street Address</label>
                  <input
                    type="text"
                    value={form.street}
                    onChange={(e) => handleInputChange('street', e.target.value)}
                    className="w-full px-4 py-3 bg-[#171717] border border-[#262626] rounded-lg text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="px-6 py-3 border border-[#262626] text-white rounded-full font-semibold hover:bg-white/5">
                    Back
                  </button>
                  <button onClick={() => setStep(3)} className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700">
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Shipping Method */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-2xl font-bold">Shipping Method</h2>
                <div className="space-y-4">
                  {[
                    { value: 'standard', label: 'Standard Delivery', estimate: '5-7 business days', price: 10 },
                    { value: 'express', label: 'Express Delivery', estimate: '2-3 business days', price: 25 },
                    { value: 'pickup', label: 'Pickup (Lagos)', estimate: 'Ready in 24 hours', price: 0 },
                  ].map((method) => (
                    <button
                      key={method.value}
                      onClick={() => setShippingMethod(method.value)}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        shippingMethod === method.value
                          ? 'border-blue-500 bg-blue-500/10'
                          : 'border-[#262626] hover:border-gray-600'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold">{method.label}</p>
                          <p className="text-sm text-gray-400">{method.estimate}</p>
                        </div>
                        <span className="font-bold">
                          {method.price === 0 ? 'Free' : `₦${method.price.toLocaleString()}`}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(2)} className="px-6 py-3 border border-[#262626] text-white rounded-full font-semibold hover:bg-white/5">
                    Back
                  </button>
                  <button onClick={() => setStep(4)} className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700">
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Payment */}
            {step === 4 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
    <h2 className="text-2xl font-bold">Payment</h2>
    
    <div className="bg-[#171717] border border-[#262626] rounded-2xl p-6 space-y-6">
      {/* Paystack Payment */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#00C48C] rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Pay with Paystack</h3>
            <p className="text-sm text-gray-400">Secure payment via Card, Bank Transfer, USSD, or Bank Account</p>
          </div>
        </div>

        {/* Supported payment methods */}
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1.5 bg-[#0A0A0A] rounded-full text-xs text-gray-300 border border-[#262626]">
            💳 Debit/Credit Card
          </span>
          <span className="px-3 py-1.5 bg-[#0A0A0A] rounded-full text-xs text-gray-300 border border-[#262626]">
            🏦 Bank Transfer
          </span>
          <span className="px-3 py-1.5 bg-[#0A0A0A] rounded-full text-xs text-gray-300 border border-[#262626]">
            📱 USSD
          </span>
          <span className="px-3 py-1.5 bg-[#0A0A0A] rounded-full text-xs text-gray-300 border border-[#262626]">
            🏛️ Bank Account
          </span>
          <span className="px-3 py-1.5 bg-[#0A0A0A] rounded-full text-xs text-gray-300 border border-[#262626]">
            📲 Apple Pay
          </span>
          <span className="px-3 py-1.5 bg-[#0A0A0A] rounded-full text-xs text-gray-300 border border-[#262626]">
            📲 Google Pay
          </span>
        </div>
      </div>

      {/* Pay Button */}
      <button
        onClick={handlePaystackPayment}
        disabled={isProcessing}
        className="w-full py-4 bg-[#00C48C] hover:bg-[#00A87B] text-white rounded-2xl font-bold text-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 active:scale-[0.98]"
      >
        {isProcessing ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Processing Payment...</span>
          </>
        ) : (
          <>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>Pay ₦{grandTotal.toLocaleString()}</span>
          </>
        )}
      </button>

      {/* Security Notice */}
      <div className="flex items-center gap-2 text-xs text-gray-500 justify-center">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        <span>Secured by Paystack | 256-bit SSL Encryption</span>
      </div>
    </div>

    <div className="flex gap-4">
      <button 
        onClick={() => setStep(3)} 
        className="px-6 py-3 border border-[#262626] text-white rounded-full font-semibold hover:bg-white/5 transition-colors"
      >
        ← Back
      </button>
    </div>
  </div>
)}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-[#171717] rounded-2xl border border-[#262626] p-6 space-y-6">
              <h2 className="text-xl font-bold">Order Summary</h2>
              
              <div className="space-y-4 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.size}-${item.color.name}`} className="flex gap-3">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,' + btoa('<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" fill="#1a1a1a"/></svg>')
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{item.product.name}</p>
                      <p className="text-xs text-gray-400">
                        {item.color.name} / {item.size} × {item.quantity}
                      </p>
                      <p className="text-sm font-bold">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-4 border-t border-[#262626]">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              {/* Coupon Field */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter Coupon"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 px-4 py-2 bg-[#111111] border border-[#262626] rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
                />
                <button 
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700"
                >
                  Apply
                </button>
              </div>

              <div className="flex justify-between text-xl font-bold pt-4 border-t border-[#262626]">
                <span>Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}