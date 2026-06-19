'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useSearch } from '@/hooks/useSearch'
import { Product } from '@/types'

const categories = ['All', 'Shirts', 'Hoodies', 'Accessories', 'Mugs', 'Caps', 'Stickers']

export function Navbar() {
  const { totalItems, setIsOpen } = useCart()
  const router = useRouter()
  const { search } = useSearch()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Product[]>([])
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.length >= 1) {
      const results = search(query)
      setSearchResults(results)
    } else {
      setSearchResults([])
    }
  }

  const handleCategoryClick = (category: string) => {
    setIsMenuOpen(false)
    if (category === 'All') {
      router.push('/')
    } else {
      router.push(`/?category=${category.toLowerCase()}`)
    }
  }

  const handleSearchSelect = (product: Product) => {
    setSearchQuery('')
    setSearchResults([])
    setIsSearchFocused(false)
    router.push(`/product/${product.id}`)
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-200"
        style={{
          backgroundColor: scrolled ? 'rgba(10, 10, 10, 0.95)' : 'rgba(10, 10, 10, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: scrolled ? '1px solid rgba(38, 38, 38, 0.8)' : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-10">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
                <span className="text-xl font-bold tracking-tight text-white">
                  ACME
                </span>
              </Link>
              
              <div className="hidden lg:flex items-center space-x-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryClick(category)}
                    className="px-4 py-2 text-sm text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-all duration-150"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div ref={searchRef} className="hidden md:block flex-1 max-w-sm mx-8 relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#111111] border border-[#262626] rounded-full text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-all duration-150"
                />
              </div>

              {isSearchFocused && searchQuery.length >= 1 && (
                <div className="absolute top-full mt-2 w-full bg-[#171717] border border-[#262626] rounded-2xl shadow-2xl overflow-hidden">
                  {searchResults.length > 0 ? (
                    <div className="py-2">
                      {searchResults.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => handleSearchSelect(product)}
                          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#262626] transition-colors duration-100 text-left"
                        >
                          <img 
                            src={product.images[0]} 
                            alt={product.name}
                            className="w-10 h-10 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-white truncate">{product.name}</p>
                            <p className="text-xs text-gray-400">{product.category}</p>
                          </div>
                          <span className="text-sm font-semibold text-blue-400">
                            ${product.price.toFixed(2)}
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="px-4 py-6 text-center">
                      <p className="text-sm text-gray-400">No products found</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2">
              <Link 
                href="/wishlist" 
                className="relative p-2.5 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-all duration-150"
              >
                <Heart className="w-5 h-5" />
              </Link>
              
              <button
                onClick={() => setIsOpen(true)}
                className="relative p-2.5 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-all duration-150"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white">{totalItems}</span>
                  </span>
                )}
              </button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2.5 text-gray-400 hover:text-white rounded-full hover:bg-white/5 transition-all duration-150"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden border-t border-[#262626] bg-[#0A0A0A]/95 backdrop-blur-xl">
            <div className="px-4 py-6 space-y-1">
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full px-4 py-3 bg-[#111111] border border-[#262626] rounded-full text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className="block w-full text-left px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-150"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>
      <div className="h-20" />
    </>
  )
}