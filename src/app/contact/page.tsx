'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, ChevronLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { AnimatePresence } from 'framer-motion';

// --- Componente para un método de contacto ---
const ContactInfoItem = ({ icon, title, details, href }: { icon: React.ReactNode, title: string, details: string, href: string }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5 }}
    whileHover={{ scale: 1.03 }}
    className="flex items-start gap-4 p-4 rounded-lg hover:bg-slate-100 transition-colors group"
  >
    <div className="bg-slate-100 group-hover:bg-blue-100 text-blue-600 rounded-lg p-3 transition-colors">
      {icon}
    </div>
    <div>
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <p className="text-blue-600 group-hover:underline">{details}</p>
    </div>
  </motion.a>
);

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-slate-900 to-gray-900 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        <div className="container relative z-10 mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">Hablemos</h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              Estamos aquí para ayudarte a transformar tu negocio. Contáctanos y descubre cómo podemos trabajar juntos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- Contenido Principal (Formulario e Info) --- */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Columna Izquierda: Información de Contacto y Mapa */}
            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, y:20 }} animate={{ opacity: 1, y:0 }} transition={{ duration: 0.7 }}>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Información de Contacto</h2>
                <p className="text-lg text-slate-600 mb-8">
                  Puedes contactarnos a través de estos canales o llenando el formulario. ¡Esperamos saber de ti!
                </p>
                <div className="space-y-4">
                  <ContactInfoItem icon={<Mail size={22} />} title="Correo Electrónico" details="info@tegsolutions.com" href="mailto:info@tegsolutions.com" />
                  <ContactInfoItem icon={<Phone size={22} />} title="Teléfono" details="+502 1234-5678" href="tel:+50212345678" />
                  <ContactInfoItem icon={<Clock size={22} />} title="Horario" details="Lunes a Viernes: 9am - 6pm" href="#" />
                </div>
              </motion.div>
              
              <motion.div initial={{ opacity: 0, y:20 }} animate={{ opacity: 1, y:0 }} transition={{ duration: 0.7, delay: 0.2 }} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100">
                <div className="h-64 bg-slate-200 flex items-center justify-center">
                  <div className="text-center text-slate-500">
                    <MapPin className="h-10 w-10 mx-auto mb-2" />
                    <p className="font-semibold">Villa Nueva, Guatemala</p>
                    <p className="text-sm">Oficina principal (visitas con cita)</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Columna Derecha: Formulario de Contacto */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="bg-white rounded-2xl shadow-2xl p-8 border border-slate-100"
            >
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12 flex flex-col items-center justify-center h-full"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Send className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-semibold text-slate-900 mb-2">¡Mensaje Enviado!</h3>
                    <p className="text-slate-600">Gracias por contactarnos. Te responderemos pronto.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                  >
                    <div className="flex items-center mb-8">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 text-blue-600">
                        <MessageCircle className="h-6 w-6" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">Envíanos un Mensaje</h2>
                        <p className="text-slate-600">Responderemos en menos de 24 horas.</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nombre completo *</Label>
                        <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Tu nombre" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Correo electrónico *</Label>
                        <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required placeholder="tu@email.com" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Asunto *</Label>
                      <Input id="subject" name="subject" value={formData.subject} onChange={handleInputChange} required placeholder="¿Cómo podemos ayudarte?" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Mensaje *</Label>
                      <Textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows={5} placeholder="Describe tu proyecto o consulta..." />
                    </div>
                    <Button type="submit" disabled={isSubmitting} size="lg" className="w-full bg-blue-600 hover:bg-blue-700 py-3 text-base">
                      {isSubmitting ? <><Loader2 className="animate-spin h-5 w-5 mr-2" /> Enviando...</> : <><Send className="h-5 w-5 mr-2" /> Enviar Mensaje</>}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

          </div>
        </div>
      </section>
    </main>
  );
}