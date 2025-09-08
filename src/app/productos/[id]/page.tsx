'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, Check, ShoppingCart, Star, Shield, Zap, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartContext } from '@/contexts/CartContext';
import { getProductById } from '@/lib/products';
import { notFound } from 'next/navigation';
import React from 'react';

// Reutilizamos el componente de encabezado para mantener la consistencia
const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.7 }}
    className="text-center max-w-3xl mx-auto mb-16"
  >
    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{title}</h2>
    <p className="text-lg md:text-xl text-slate-600">{subtitle}</p>
  </motion.div>
);

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = React.use(params);
  const productId = parseInt(id);

  if (isNaN(productId)) {
    notFound();
  }

  const product = getProductById(productId);
  const { addItem } = useCartContext();
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  if (!product) {
    notFound();
  }

  const handleAddToCart = (planId: number) => {
    addItem(product.id, planId, 1);
    setSelectedPlan(planId);
    setTimeout(() => setSelectedPlan(null), 2000);
  };

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Product Header */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Product Image */}
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 shadow-lg">
                <Image
                  src={product.illustration}
                  alt={product.name}
                  fill
                  className="object-contain p-8"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="absolute -top-4 -left-4">
                <Badge className="bg-blue-500 text-white px-4 py-2 text-sm font-semibold shadow-md">
                  Más Vendido
                </Badge>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">{product.name}</h1>
                <p className="text-xl text-slate-600 mb-6 leading-relaxed">{product.tagline}</p>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />)}
                  </div>
                  <span className="text-slate-600">4.9 (128 reseñas)</span>
                </div>
              </div>
              <p className="text-lg text-slate-700 leading-relaxed">{product.description}</p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-3"><Shield className="h-6 w-6 text-green-500 flex-shrink-0" /> <span className="text-slate-700">Garantía de 1 año</span></div>
                <div className="flex items-center gap-3"><Zap className="h-6 w-6 text-blue-500 flex-shrink-0" /> <span className="text-slate-700">Implementación rápida</span></div>
                <div className="flex items-center gap-3"><Clock className="h-6 w-6 text-purple-500 flex-shrink-0" /> <span className="text-slate-700">Soporte 24/7</span></div>
                <div className="flex items-center gap-3"><Check className="h-6 w-6 text-green-500 flex-shrink-0" /> <span className="text-slate-700">Actualizaciones gratis</span></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-16 md:py-24 bg-slate-100">
        <div className="container mx-auto px-6 lg:px-8">
          <SectionHeader title="Características y Beneficios" subtitle="Descubre cómo nuestro producto puede transformar tu negocio" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {product.featuresAndBenefits.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mb-6">
                  <Check className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.feature}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans Comparison */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <SectionHeader title="Elige el Plan Perfecto" subtitle="Compara nuestras opciones y selecciona la que mejor se adapte a tus necesidades" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {product.pricingTiers.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col rounded-3xl p-8 transition-all duration-300 ${
                  plan.popular
                    ? 'border-2 border-blue-500 shadow-2xl relative scale-105 bg-white'
                    : 'border border-slate-200 shadow-lg bg-white'
                }`}
              >
                {/* Plan Header */}
                <div className="text-center mb-8">
                  {plan.popular && (
                    <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-white px-4 py-1 text-sm font-semibold">
                      Más Popular
                    </Badge>
                  )}
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center mb-4">
                    <span className="text-4xl font-bold text-slate-900">
                      {typeof plan.price === 'number' ? `Q${plan.price}` : plan.price}
                    </span>
                    {plan.frequency && <span className="text-slate-600 ml-1.5">/{plan.frequency}</span>}
                  </div>
                </div>

                {/* Plan Features */}
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                      <span className="text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button - Pushed to bottom */}
                <div className="mt-auto pt-6">
                  <Button
                    onClick={() => handleAddToCart(plan.id)}
                    className={`w-full py-3 text-base font-semibold rounded-lg transition-all duration-300 ${
                      selectedPlan === plan.id
                        ? 'bg-green-500 hover:bg-green-600'
                        : plan.popular
                        ? 'bg-blue-500 hover:bg-blue-600'
                        : 'bg-slate-900 hover:bg-slate-800'
                    }`}
                    disabled={typeof plan.price !== 'number'}
                  >
                    {selectedPlan === plan.id ? (
                      <>✅ Añadido</>
                    ) : typeof plan.price !== 'number' ? (
                      'Contactar para precio'
                    ) : (
                      <>
                        <ShoppingCart className="h-5 w-5 mr-2" />
                        Añadir al carrito
                      </>
                    )}
                  </Button>
                  {typeof plan.price !== 'number' && (
                    <p className="text-center text-slate-500 text-sm mt-3">Precio personalizado</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}