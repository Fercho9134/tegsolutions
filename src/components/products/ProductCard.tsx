import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/lib/products';
import { Check, ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const lowestPrice = product.pricingTiers
    .filter(tier => typeof tier.price === 'number')
    .reduce((min, tier) => Math.min(min, tier.price as number), Infinity);
  
  const hasFreeTier = product.pricingTiers.some(tier => tier.price === 0 || tier.price === 'Gratis');

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      transition={{ duration: 0.2 }}
      className="group bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-xl"
    >
      {/* Image Container */}
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
        <Image
          src={product.illustration}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        
        {/* Badge */}
        <div className="absolute top-4 left-4">
          <Badge className="bg-white text-slate-900 hover:bg-white font-semibold">
            {product.pricingTiers.length} Planes
          </Badge>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 flex-grow flex flex-col">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            {product.tagline}
          </p>
          
          {/* Features Preview */}
          <div className="space-y-2 mb-4">
            {product.featuresAndBenefits.slice(0, 2).map((feature, index) => (
              <div key={index} className="flex items-start space-x-2">
                <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-600">{feature.feature}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Price & CTA */}
        <div className="mt-auto space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-baseline">
              {hasFreeTier ? (
                <span className="text-2xl font-bold text-green-600">Gratis</span>
              ) : (
                <span className="text-2xl font-bold text-slate-900">
                  {lowestPrice !== Infinity ? `Desde Q${lowestPrice}` : 'Consultar'}
                </span>
              )}
            </div>
          </div>
          
          <Button 
            className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl py-6 font-semibold transition-all duration-300 group/btn"
            asChild
          >
            <Link href={`/productos/${product.id}`}>
              Descubrir Más
              <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}