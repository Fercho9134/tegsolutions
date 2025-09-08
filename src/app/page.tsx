'use client';

import Link from 'next/link';
import { ChevronDown, ArrowRight, Star, Shield, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/products/ProductCard';
import { getAllProducts } from '@/lib/products';

// Componente para los encabezados de sección para evitar repetición
interface SectionHeaderProps {
  title: string;
  subtitle: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle }) => (
  <motion.div
    className="text-center max-w-3xl mx-auto mb-16"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.7 }}
  >
    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
      {title}
    </h2>
    <p className="text-lg md:text-xl text-slate-600">
      {subtitle}
    </p>
  </motion.div>
);

export default function HomePage() {
  const products = getAllProducts();

  const scrollToProducts = () => {
    const productsSection = document.getElementById('products');
    productsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const heroVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay }
    }),
  };

  return (
    <main className="flex flex-col bg-white">
      {/* Hero Section */}
      <section className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-gray-900 text-white overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900 opacity-80"></div>

        <div className="container relative z-10 flex flex-col items-center justify-center text-center mx-auto px-6 lg:px-8 py-20">
          
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            <div className="inline-flex items-center rounded-full bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300 mb-6 border border-blue-500/20">
              <Zap className="h-4 w-4 mr-2 text-blue-400" />
              Innovación tecnológica para tu negocio
            </div>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tighter"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            Soluciones Digitales para{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Impulsar
            </span>{' '}
            tu Éxito
          </motion.h1>
          
          <motion.p
            className="text-lg md:text-xl text-slate-300 mb-10 max-w-3xl leading-relaxed"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
            Descubre nuestras herramientas diseñadas para optimizar procesos, 
            aumentar la productividad y hacer crecer tu empresa en la era digital.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-16"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            custom={0.4}
          >
            <Button 
              size="lg" 
              className="bg-white text-slate-900 hover:bg-gray-200 px-8 py-3 text-base font-semibold rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
              onClick={scrollToProducts}
            >
              Explorar Productos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="bg-blue-500/20 border-blue-500 text-white hover:bg-blue-500/30 hover:border-blue-500 hover:text-white px-8 py-3 text-base font-semibold rounded-lg transition-transform duration-300 hover:scale-105"
              asChild
            >
              <Link href="/contact">Contactar Ahora</Link>
            </Button>
          </motion.div>

          {/* Stats Section */}
          <motion.div 
            className="w-full max-w-4xl mt-12 p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
            custom={0.5}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-1">500+</div>
                <div className="text-slate-400 text-sm tracking-wide uppercase">Clientes Satisfechos</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-400 mb-1">99.9%</div>
                <div className="text-slate-400 text-sm tracking-wide uppercase">Uptime Garantizado</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400 mb-1">24/7</div>
                <div className="text-slate-400 text-sm tracking-wide uppercase">Soporte Técnico</div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="absolute bottom-8 animate-bounce cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          onClick={scrollToProducts}
        >
          <ChevronDown className="h-10 w-10 text-white/50 hover:text-white transition-colors" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-6 lg:px-8">
          <SectionHeader 
            title="¿Por qué elegirnos?"
            subtitle="Ofrecemos soluciones robustas y confiables que realmente marcan la diferencia en tu negocio."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Star className="h-10 w-10 text-blue-500" />, title: "Calidad Premium", description: "Productos desarrollados con los más altos estándares de calidad y rendimiento." },
              { icon: <Shield className="h-10 w-10 text-purple-500" />, title: "Seguridad Garantizada", description: "Protegemos tus datos con las mejores prácticas de seguridad del mercado." },
              { icon: <Zap className="h-10 w-10 text-green-500" />, title: "Rápida Implementación", description: "Soluciones que se adaptan y despliegan rápidamente para tus necesidades específicas." }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center text-center transition-transform duration-300 ease-in-out"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-slate-100 mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <SectionHeader 
            title="Nuestros Productos Estrella"
            subtitle="Soluciones innovadoras diseñadas para satisfacer las necesidades específicas de tu empresa."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}