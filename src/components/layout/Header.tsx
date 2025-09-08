'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCartContext } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useCartContext();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link 
          href="/" 
          className="flex items-center space-x-2 transition-opacity hover:opacity-80"
        >
          <div className="flex items-baseline">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Teg
            </span>
            <span className="text-2xl font-bold text-foreground">Solutions</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            href="/"
            className="text-sm font-medium transition-colors hover:text-primary text-foreground/80"
          >
            Inicio
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium transition-colors hover:text-primary text-foreground/80"
          >
            Sobre Nosotros
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium transition-colors hover:text-primary text-foreground/80"
          >
            Contacto
          </Link>
        </nav>

        {/* Cart Icon */}
        <div className="flex items-center space-x-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative h-10 w-10 rounded-full"
            asChild
          >
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </Button>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-10 w-10 rounded-full"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={cn(
        "md:hidden border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all duration-300 ease-in-out",
        isMenuOpen ? "max-h-48 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
      )}>
        <nav className="container px-4 py-4 space-y-4">
          <Link
            href="/"
            className="block text-sm font-medium transition-colors hover:text-primary text-foreground/80 py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Inicio
          </Link>
          <Link
            href="/about"
            className="block text-sm font-medium transition-colors hover:text-primary text-foreground/80 py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Sobre Nosotros
          </Link>
          <Link
            href="/contact"
            className="block text-sm font-medium transition-colors hover:text-primary text-foreground/80 py-2"
            onClick={() => setIsMenuOpen(false)}
          >
            Contacto
          </Link>
        </nav>
      </div>
    </header>
  );
}