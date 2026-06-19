'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Check, Package, ShoppingBag } from 'lucide-react';

interface OrderDetails {
  id: string;
  items: any[];
  total: number;
  date: string;
}

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState<OrderDetails | null>(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem('lastOrder');
    if (savedOrder) {
      setOrder(JSON.parse(savedOrder));
    }
  }, []);

  return (
    <div className="min-h-screen bg-primary-bg pt-20 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full mx-4"
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-24 h-24 bg-accent-success rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-12 h-12 text-white" />
          </motion.div>
          
          <h1 className="text-4xl font-bold mb-4">Order Successfully Placed</h1>
          <p className="text-text-secondary text-lg">
            Thank you for your purchase! We'll send you shipping confirmation soon.
          </p>
        </div>

        {order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-primary-card rounded-2xl border border-primary-border p-8 space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Order Details</h2>
              <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm">
                {order.id}
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-text-secondary">
                <span>Order ID</span>
                <span className="text-white font-mono">{order.id}</span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>Date</span>
                <span className="text-white">
                  {new Date(order.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>Items</span>
                <span className="text-white">{order.items.length} items</span>
              </div>
              <div className="flex justify-between text-text-secondary">
                <span>Total Paid</span>
                <span className="text-xl font-bold text-white">${order.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-primary-border space-y-4">
              <h3 className="font-semibold">Items Purchased</h3>
              {order.items.map((item: any, index: number) => (
                <div key={index} className="flex items-center gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{item.product.name}</p>
                    <p className="text-xs text-text-secondary">
                      {item.color.name} / {item.size} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-bold">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <div className="flex gap-4 mt-8 justify-center">
          <Link href="/">
            <motion.button
              className="px-8 py-3 bg-accent rounded-full text-white font-semibold flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingBag className="w-5 h-5" />
              Continue Shopping
            </motion.button>
          </Link>
          <button
            onClick={() => window.print()}
            className="px-8 py-3 border border-primary-border rounded-full text-white font-semibold flex items-center gap-2 hover:bg-white/5"
          >
            <Package className="w-5 h-5" />
            Track Order
          </button>
        </div>
      </motion.div>
    </div>
  );
}