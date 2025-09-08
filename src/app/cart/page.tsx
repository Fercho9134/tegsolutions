'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Plus, Minus, Trash2, ShoppingBag, ArrowRight, CreditCard, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartContext } from '@/contexts/CartContext';
import { getProductById, getPriceByProductAndTier } from '@/lib/products';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, getTotalPrice, getTotalItems } = useCartContext();
  const cartItems = items.map(item => {
    const product = getProductById(item.productId);
    const priceInfo = getPriceByProductAndTier(item.productId, item.planId);
    return {
      ...item,
      product,
      priceInfo,
      total: priceInfo && typeof priceInfo.price === 'number' ? priceInfo.price * item.quantity : 0
    };
  }).filter(item => item.product && item.priceInfo);

  const subtotal = cartItems.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * 0.12;
  const total = subtotal;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-6 lg:px-8 py-12 md:py-16">
          {/* Header */}

          {/* Empty State */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-12 w-12 text-slate-400" />
            </div>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">Tu carrito está vacío</h2>
            <p className="text-slate-600 mb-8 max-w-md mx-auto">
              Agrega algunos productos increíbles para comenzar a transformar tu negocio
            </p>
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 py-6 text-lg">
              <Link href="/">
                Explorar Productos
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-6 lg:px-8 py-12 md:py-16">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Carrito de Compras</h1>
            <Button
              variant="outline"
              onClick={clearCart}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Vaciar carrito
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden"
            >
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">
                  Productos ({getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'})
                </h2>
              </div>

              <AnimatePresence>
                {cartItems.map((item, index) => (
                  <motion.div
                    key={`${item.productId}-${item.planId}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="p-6 border-b border-slate-100 last:border-b-0"
                  >
                    <div className="flex items-start space-x-4">
                      {/* Product Image */}
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                        <Image
                          src={item.product!.illustration}
                          alt={item.product!.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-grow">
                        <h3 className="font-semibold text-slate-900 mb-1">
                          {item.product!.name}
                        </h3>
                        <p className="text-slate-600 text-sm mb-2">
                          Plan: {item.priceInfo!.name}
                        </p>
                        <p className="text-lg font-bold text-blue-600">
                          Q{typeof item.priceInfo!.price === 'number' ? item.priceInfo!.price : '0'}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-3">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 rounded-full"
                          onClick={() => updateQuantity(item.productId, item.planId, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>

                        <span className="text-lg font-semibold text-slate-900 min-w-[2rem] text-center">
                          {item.quantity}
                        </span>

                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 rounded-full"
                          onClick={() => updateQuantity(item.productId, item.planId, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>

                      {/* Remove Button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => removeItem(item.productId, item.planId)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Subtotal */}
                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100">
                      <span className="text-slate-600">Subtotal</span>
                      <span className="text-lg font-bold text-slate-900">
                        Q{item.total.toFixed(2)}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 sticky top-8"
            >
              <h2 className="text-xl font-semibold text-slate-900 mb-6">Resumen del Pedido</h2>

              {/* Pricing Breakdown */}
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="text-slate-900">Q{(subtotal-tax).toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-600">Impuestos (12%)</span>
                  <span className="text-slate-900">Q{tax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-lg font-bold pt-4 border-t border-slate-200">
                  <span className="text-slate-900">Total</span>
                  <span className="text-blue-600">Q{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Button className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg font-semibold rounded-xl mb-4">
                <Link href="/checkout" className="flex items-center justify-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Proceder al Pago
                </Link>
              </Button>

              {/* Continue Shopping */}
              <Button variant="outline" className="w-full py-6 text-lg rounded-xl" asChild>
                <Link href="/">
                  <ChevronLeft className="h-5 w-5 mr-2" />
                  Seguir Comprando
                </Link>
              </Button>

              {/* Security Badge */}
              <div className="mt-6 p-4 bg-slate-50 rounded-lg text-center">
                <div className="flex items-center justify-center mb-2">
                  <Shield className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-sm font-semibold text-slate-900">Compra Segura</span>
                </div>
                <p className="text-xs text-slate-600">
                  Tus datos están protegidos con encriptación SSL de 256-bit
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Recommended Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-semibold text-slate-900 mb-8">Productos Recomendados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getProductById(1) && (
              <div className="bg-white rounded-2xl p-4 shadow-lg border border-slate-100">
                <div className="relative h-32 rounded-lg overflow-hidden bg-slate-100 mb-4">
                  <Image
                    src={getProductById(1)!.illustration}
                    alt={getProductById(1)!.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{getProductById(1)!.name}</h3>
                <p className="text-slate-600 text-sm mb-4">{getProductById(1)!.tagline}</p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href={`/productos/1`}>Ver detalles</Link>
                </Button>
              </div>
            )}

            {getProductById(2) && (
              <div className="bg-white rounded-2xl p-4 shadow-lg border border-slate-100">
                <div className="relative h-32 rounded-lg overflow-hidden bg-slate-100 mb-4">
                  <Image
                    src={getProductById(2)!.illustration}
                    alt={getProductById(2)!.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{getProductById(2)!.name}</h3>
                <p className="text-slate-600 text-sm mb-4">{getProductById(2)!.tagline}</p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href={`/productos/2`}>Ver detalles</Link>
                </Button>
              </div>
            )}

            {getProductById(3) && (
              <div className="bg-white rounded-2xl p-4 shadow-lg border border-slate-100">
                <div className="relative h-32 rounded-lg overflow-hidden bg-slate-100 mb-4">
                  <Image
                    src={getProductById(3)!.illustration}
                    alt={getProductById(3)!.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{getProductById(3)!.name}</h3>
                <p className="text-slate-600 text-sm mb-4">{getProductById(3)!.tagline}</p>
                <Button variant="outline" size="sm" asChild className="w-full">
                  <Link href={`/productos/3`}>Ver detalles</Link>
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}