'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Users, Target, Globe, Award, Heart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

// --- Componente Reutilizable para Encabezados de Sección ---
const SectionHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.7 }}
    className="text-center max-w-3xl mx-auto mb-16"
  >
    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{title}</h2>
    <p className="text-lg md:text-xl text-slate-600">{subtitle}</p>
  </motion.div>
);

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const teamMembers = [
    { name: "María Rodríguez", role: "CEO & Fundadora", image: "/avatar.jpg", description: "Más de 15 años de experiencia en desarrollo de software empresarial." },
    { name: "Carlos Mendoza", role: "CTO", image: "/avatar.jpg", description: "Especialista en arquitectura de sistemas escalables y seguros." },
    { name: "Ana López", role: "Diseñadora UX/UI", image: "/avatar.jpg", description: "Apasionada por crear experiencias digitales intuitivas y hermosas." },
    { name: "Javier Ruiz", role: "Desarrollador Senior", image: "/avatar.jpg", description: "Experto en tecnologías modernas y mejores prácticas de desarrollo." }
  ];
  const stats = [
    { number: "500+", label: "Clientes Satisfechos" },
    { number: "1000+", label: "Proyectos Completados" },
    { number: "98%", label: "Tasa de Retención" },
    { number: "24/7", label: "Soporte Dedicado" }
  ];
  const values = [
    { icon: <Target className="h-8 w-8 text-blue-600" />, title: "Innovación", description: "Buscamos constantemente nuevas formas de resolver problemas y mejorar nuestras soluciones." },
    { icon: <Heart className="h-8 w-8 text-red-500" />, title: "Pasión", description: "Amamos lo que hacemos y nos comprometemos con el éxito de cada cliente." },
    { icon: <Award className="h-8 w-8 text-amber-500" />, title: "Excelencia", description: "Nos esforzamos por la más alta calidad en cada aspecto de nuestro trabajo." },
    { icon: <Globe className="h-8 w-8 text-green-500" />, title: "Impacto", description: "Creemos en la tecnología como fuerza para el crecimiento y transformación positiva." }
  ];
  const faqs = [
    { question: "¿Cuánto tiempo toma implementar una solución?", answer: "El tiempo de implementación varía según la complejidad. Un ERP puede tomar de 2-4 semanas, mientras que una app personalizada puede llevar de 4-8 semanas. Siempre ofrecemos un cronograma detallado." },
    { question: "¿Ofrecen soporte técnico después de la implementación?", answer: "Sí, todos nuestros planes incluyen soporte técnico. Ofrecemos diferentes niveles, desde soporte básico por correo electrónico hasta soporte dedicado 24/7 para clientes empresariales." },
    { question: "¿Sus soluciones son escalables?", answer: "Absolutamente. Todas nuestras soluciones están diseñadas con una arquitectura modular y escalable, pensando en el crecimiento futuro de tu negocio." },
    { question: "¿Trabajan con empresas internacionales?", answer: "Sí, tenemos experiencia trabajando con clientes en múltiples países. Nuestras soluciones se adaptan a diferentes regulaciones, idiomas y mercados." }
  ];

  const toggleFaq = (index: number) => setOpenFaq(openFaq === index ? null : index);

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative py-32 md:py-40 bg-gradient-to-br from-slate-900 to-gray-900 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        <div className="container relative z-10 mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tighter">Sobre TegSolutions</h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              Transformando ideas en soluciones digitales que impulsan el crecimiento empresarial.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story & Vision Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Nuestra Historia</h2>
              <div className="space-y-4 text-slate-700 text-lg leading-relaxed max-w-xl">
                <p>Fundada en 2015, TegSolutions nació para hacer la tecnología accesible y beneficiosa para empresas de todos los tamaños. Lo que comenzó como un pequeño equipo apasionado, se ha convertido en una empresa líder en soluciones digitales.</p>
                <p>Nuestra misión es clara: empoderar a las empresas con tecnología que no solo resuelve problemas, sino que crea oportunidades y impulsa el crecimiento sostenible.</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-8 text-white shadow-2xl"
            >
              <Users className="h-10 w-10 mb-6 text-blue-200" />
              <h3 className="text-2xl font-bold mb-4">Nuestra Visión</h3>
              <p className="text-blue-200 leading-relaxed">
                Ser el partner tecnológico preferido para empresas que buscan innovar, a través de soluciones de clase mundial que son tan escalables como sus ambiciones.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x md:divide-slate-200">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2 tracking-tighter">{stat.number}</div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <SectionHeader title="Nuestros Valores" subtitle="Los principios que guían cada decisión y cada solución que creamos." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="text-center p-6 border border-slate-100 rounded-2xl shadow-lg shadow-slate-100/50 transition-shadow"
              >
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-6">{value.icon}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-6 lg:px-8">
          <SectionHeader title="Nuestro Equipo" subtitle="Expertos apasionados dedicados a tu éxito." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 text-center"
              >
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <Image src={member.image} alt={member.name} layout="fill" className="rounded-full object-cover shadow-md" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-4">{member.role}</p>
                <p className="text-slate-600 text-sm leading-relaxed">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <SectionHeader title="Preguntas Frecuentes" subtitle="Respuestas a las preguntas más comunes sobre nuestros servicios." />
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-100 p-2 md:p-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-slate-200 last:border-b-0">
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex items-center justify-between w-full py-5 px-6 text-left hover:bg-slate-50 rounded-lg"
                >
                  <span className="text-lg font-semibold text-slate-800 pr-4">{faq.question}</span>
                  <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${openFaq === index ? 'rotate-180 text-blue-600' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 px-6 text-slate-600 leading-relaxed">{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-slate-100">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-12 text-center max-w-4xl mx-auto shadow-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Listo para transformar tu negocio?</h2>
              <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Hablemos de tus ideas y de cómo podemos ayudarte a alcanzar tus metas.
              </p>
              <Button size="lg" className="bg-white text-slate-900 hover:bg-gray-200 px-8 py-3 text-base font-semibold rounded-lg shadow-lg" asChild>
                <Link href="/contact">
                  Contáctanos Ahora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}