'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSearchParams } from 'next/navigation'
import { ProductCard } from '@/components/ProductCard'
import { products } from '@/data/products'
import { Category } from '@/types'

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Shirts', value: 'shirts' },
  { label: 'Hoodies', value: 'hoodies' },
  { label: 'Accessories', value: 'accessories' },
  { label: 'Mugs', value: 'mugs' },
  { label: 'Caps', value: 'caps' },
  { label: 'Stickers', value: 'stickers' },
]

export default function HomePage() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get('category') as Category | null
  const [activeCategory, setActiveCategory] = useState<Category>('all')
  const [showHero, setShowHero] = useState(true)
  const productsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (categoryParam && categories.some(c => c.value === categoryParam)) {
      setActiveCategory(categoryParam)
      setShowHero(false)
      // Scroll to products after a short delay
      setTimeout(() => {
        productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    } else if (!categoryParam) {
      setShowHero(true)
      setActiveCategory('all')
    }
  }, [categoryParam])

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(product => product.category === activeCategory)

  const handleCategoryChange = (category: Category) => {
    setActiveCategory(category)
    setShowHero(false)
    const url = category === 'all' ? '/' : `/?category=${category}`
    window.history.pushState({}, '', url)
    // Scroll to products
    setTimeout(() => {
      productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <AnimatePresence>
        {showHero && (
          <motion.section
            initial={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden px-4 pt-20 pb-32"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-blue-600/20 via-transparent to-transparent" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-3xl" />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative max-w-5xl mx-auto text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
              >
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-sm text-gray-300">New Collection 2024</span>
              </motion.div>

              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-6">
                <span className="text-white">Premium</span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 text-transparent bg-clip-text">
                  Collection
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                Discover our curated selection of premium products. 
                Where quality craftsmanship meets contemporary design.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-all duration-200"
                  onClick={() => {
                    setShowHero(false)
                    setTimeout(() => {
                      productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }, 100)
                  }}
                >
                  Shop Now
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border border-white/20 text-white hover:bg-white/5 rounded-full font-semibold transition-all duration-200"
                >
                  View Collection
                </motion.button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto"
              >
                {[
                  { label: 'Products', value: '48+' },
                  { label: 'Happy Customers', value: '10K+' },
                  { label: 'Countries', value: '30+' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Category Filter - Always visible */}
      <section ref={productsRef} className="max-w-7xl mx-auto px-4 pt-8 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-2 justify-center sticky top-24 z-40 bg-[#0A0A0A]/95 backdrop-blur-sm py-4"
        >
          {categories.map((category) => (
            <motion.button
              key={category.value}
              onClick={() => handleCategoryChange(category.value)}
              whileTap={{ scale: 0.95 }}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category.value
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                  : 'bg-[#171717] text-gray-400 border border-[#262626] hover:border-gray-600'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No products found in this category.</p>
          </div>
        )}
      </section>

      {/* Features Banner - Only on home page */}
      {showHero && (
        <section className="border-t border-[#262626]">
          <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $100' },
                { icon: '🔄', title: 'Easy Returns', desc: '30-day return policy' },
                { icon: '🔒', title: 'Secure Checkout', desc: 'SSL encrypted payments' },
              ].map((feature) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-center p-8 rounded-3xl bg-[#111111] border border-[#262626]"
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}