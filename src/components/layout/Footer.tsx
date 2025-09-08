import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/20">
      <div className="container px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="flex items-baseline">
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Teg
                </span>
                <span className="text-2xl font-bold text-foreground">Solutions</span>
              </div>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-md text-lg leading-relaxed">
              Soluciones tecnológicas innovadoras para impulsar tu negocio hacia el futuro. 
              Transformamos ideas en realidades digitales.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Mail className="h-5 w-5 text-primary" />
                <span>info@tegsolutions.com</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Phone className="h-5 w-5 text-primary" />
                <span>+502 1234-5678</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Av. Tecnológica 123, Ciudad Digital</span>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-foreground">Enlaces Rápidos</h3>
            <ul className="space-y-4">
              <li>
                <Link 
                  href="/" 
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-lg"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link 
                  href="/about" 
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-lg"
                >
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-lg"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Social Media */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-foreground">Síguenos</h3>
            <p className="text-muted-foreground mb-6 text-lg">
              Mantente conectado con nosotros a través de nuestras redes sociales.
            </p>
            
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
                aria-label="Twitter"
              >
                <Twitter className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center transition-all duration-200 hover:bg-primary hover:text-primary-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-border/40 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-center md:text-left mb-4 md:mb-0">
            © {new Date().getFullYear()} TegSolutions. Todos los derechos reservados.
          </p>
          
          <div className="flex space-x-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">
              Privacidad
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Términos
            </Link>
            <Link href="#" className="hover:text-foreground transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}