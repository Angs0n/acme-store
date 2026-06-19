'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Heart, ShoppingCart } from 'lucide-react'
import { Product } from '@/types'
import { useWishlist } from '@/context/WishlistContext'
import { useCart } from '@/context/CartContext'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const { addToCart } = useCart()
  const inWishlist = isInWishlist(product.id)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 'M', product.colors[0], 1)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      layout
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/product/${product.id}`}>
        <div 
          className={`relative overflow-hidden rounded-3xl transition-all duration-200 ${
            isHovered 
              ? 'border-blue-600 shadow-2xl shadow-blue-600/10' 
              : 'border-[#262626]'
          } border bg-[#171717]`}
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-[#111111]">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-[#1a1a1a]" />
            )}
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-200"
              style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
              onLoad={() => setImageLoaded(true)}
              loading="lazy"
            />
            
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-200"
              style={{ opacity: isHovered ? 1 : 0 }}
            />

            <div
              className="absolute bottom-4 left-4 right-4 flex gap-2 transition-all duration-200"
              style={{ 
                opacity: isHovered ? 1 : 0, 
                transform: isHovered ? 'translateY(0)' : 'translateY(20px)' 
              }}
            >
              <button
                onClick={handleQuickAdd}
                className="flex-1 py-3 bg-white text-black rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:bg-gray-200 active:scale-95 transition-all duration-150"
              >
                <ShoppingCart className="w-4 h-4" />
                Quick Add
              </button>
            </div>
          </div>

          <div className="p-6 space-y-3">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors duration-200">
                {product.name}
              </h3>
              <p className="text-sm text-gray-400 line-clamp-1">
                {product.description}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-white">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-sm text-gray-500">USD</span>
              </div>
              
              {product.stock <= 5 && product.stock > 0 && (
                <span className="text-xs font-medium text-orange-400 bg-orange-400/10 px-2.5 py-1 rounded-full">
                  Only {product.stock} left
                </span>
              )}
              {product.stock === 0 && (
                <span className="text-xs font-medium text-red-400 bg-red-400/10 px-2.5 py-1 rounded-full">
                  Sold Out
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>

      <button
        className="absolute top-4 right-4 z-10 p-2.5 rounded-full backdrop-blur-md bg-black/40 border border-white/10 active:scale-90 transition-transform duration-150"
        onClick={(e) => {
          e.preventDefault()
          inWishlist ? removeFromWishlist(product.id) : addToWishlist(product)
        }}
      >
        <Heart
          className="w-5 h-5"
          fill={inWishlist ? '#EF4444' : 'none'}
          stroke={inWishlist ? '#EF4444' : '#FFFFFF'}
        />
      </button>
    </motion.div>
  )
}