'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, CreditCard, Lock, CheckCircle, Shield, ArrowRight, User, Mail, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCartContext } from '@/contexts/CartContext';
import { getProductById, getPriceByProductAndTier } from '@/lib/products';

export default function CheckoutPage() {
  const { items, clearCart } = useCartContext();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  
  // Estado del formulario simplificado (sin campos de envío)
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvc: ''
  });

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
  const total = subtotal + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setIsCompleted(true);
    clearCart();
  };
  
  // --- Pantalla de Carrito Vacío ---
  if (cartItems.length === 0 && !isCompleted) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">No hay productos para pagar</h1>
          <p className="text-slate-600 mb-8">Tu carrito está vacío. Agrega productos antes de finalizar la compra.</p>
          <Button asChild>
            <Link href="/">Volver a la tienda</Link>
          </Button>
        </div>
      </main>
    );
  }
  
  // --- Pantalla de Pago Completado ---
  if (isCompleted) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12 max-w-lg w-full text-center"
        >
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-3">¡Pago Completado!</h1>
          <p className="text-slate-600 mb-8">
            Tu pedido ha sido procesado exitosamente. Nos pondremos en contacto contigo lo antes posible para definir los detalles de tu compra.
          </p>
          <div className="bg-slate-50/70 rounded-xl p-4 mb-8 text-left text-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-600">No. de orden</span>
              <span className="font-semibold font-mono text-slate-800">#ORD-{Math.random().toString(36).substring(2, 9).toUpperCase()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Total pagado</span>
              <span className="text-lg font-bold text-green-600">Q{total.toFixed(2)}</span>
            </div>
          </div>
          <Button asChild size="lg" className="w-full bg-blue-600 hover:bg-blue-700 py-3 text-base">
            <Link href="/">
              Seguir Comprando
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </main>
    );
  }

  // --- Página Principal de Checkout ---
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-6 lg:px-8 py-12 md:py-16">
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Finalizar Compra</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12">
          {/* Columna Izquierda: Formulario */}
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 h-fit"
          >
            {/* 1. Información del Cliente */}
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center">
                <span className="bg-slate-800 text-white rounded-full h-8 w-8 text-sm font-bold flex items-center justify-center mr-3">1</span>
                Información del Cliente
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Nombre</Label>
                  <Input id="firstName" name="firstName" value={formData.firstName} onChange={handleInputChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Apellido</Label>
                  <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleInputChange} required />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required />
                </div>
              </div>
            </section>

            <hr className="my-8 border-slate-200" />

            {/* 2. Detalles del Pago */}
            <section>
              <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center">
                <span className="bg-slate-800 text-white rounded-full h-8 w-8 text-sm font-bold flex items-center justify-center mr-3">2</span>
                Detalles del Pago
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="cardName">Nombre en la Tarjeta</Label>
                  <Input id="cardName" name="cardName" placeholder="Juan Pérez" value={formData.cardName} onChange={handleInputChange} required />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="cardNumber">Número de Tarjeta</Label>
                  <Input id="cardNumber" name="cardNumber" placeholder="1234 5678 9012 3456" value={formData.cardNumber} onChange={handleInputChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cardExpiry">Expiración (MM/AA)</Label>
                  <Input id="cardExpiry" name="cardExpiry" placeholder="MM/AA" value={formData.cardExpiry} onChange={handleInputChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cardCvc">CVC</Label>
                  <Input id="cardCvc" name="cardCvc" placeholder="123" value={formData.cardCvc} onChange={handleInputChange} required />
                </div>
              </div>
            </section>
            
            {/* Botón de Pago */}
            <Button
              type="submit"
              disabled={isProcessing}
              size="lg"
              className="w-full bg-blue-600 hover:bg-blue-700 mt-10 py-3 text-base font-semibold rounded-lg disabled:opacity-70"
            >
              {isProcessing ? (
                <><Loader2 className="animate-spin h-5 w-5 mr-2" /> Procesando...</>
              ) : (
                <><Lock className="h-5 w-5 mr-2" /> Pagar Q{total.toFixed(2)}</>
              )}
            </Button>
          </motion.form>

          {/* Columna Derecha: Resumen del Pedido */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 sticky top-8 h-fit mt-8 lg:mt-0"
          >
            <h2 className="text-xl font-semibold text-slate-900 mb-6">Resumen del Pedido</h2>
            <div className="space-y-4 mb-6 border-b border-slate-200 pb-6">
              {cartItems.map((item) => (
                <div key={`${item.productId}-${item.planId}`} className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-slate-900">{item.product!.name}</p>
                    <p className="text-sm text-slate-600">{item.priceInfo!.name} × {item.quantity}</p>
                  </div>
                  <span className="font-semibold text-slate-800">Q{item.total.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-slate-600"><span>Subtotal</span><span>Q{subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-slate-600"><span>Impuestos (12%)</span><span>Q{tax.toFixed(2)}</span></div>
              <div className="flex justify-between text-lg font-bold pt-3 border-t border-slate-200">
                <span className="text-slate-900">Total</span>
                <span className="text-blue-600">Q{total.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="bg-slate-50 rounded-lg p-4 flex items-center gap-3">
              <Shield className="h-6 w-6 text-green-600 flex-shrink-0" />
              <div>
                <span className="text-sm font-semibold text-slate-900">Compra Segura</span>
                <p className="text-xs text-slate-600">Tus datos están protegidos con encriptación SSL.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}