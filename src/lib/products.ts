// 1. --- DEFINICIÓN DE TIPOS ---

export interface PricingTier {
    id: number;
  name: string;
  popular: boolean;
  price: number | string;
  frequency: string;
  features: string[];
}

export interface FeatureBenefit {
  feature: string;
  benefit: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  illustration: string;
  description: string;
  pricingTiers: PricingTier[];
  featuresAndBenefits: FeatureBenefit[];
}


// 2. --- BASE DE DATOS (JSON como constante) ---

const productsData: Product[] = [
  {
    "id": 1,
    "slug": "soluciones-erp",
    "name": "Solución ERP Integrada",
    "tagline": "Optimiza y automatiza los procesos de tu empresa.",
    "illustration": "/erp-mockup.png",
    "description": "Nuestro sistema de planificación de recursos empresariales (ERP) se adapta a distintas industrias, unificando la gestión de finanzas, inventario, ventas y recursos humanos en una sola plataforma intuitiva y escalable.",
    "pricingTiers": [
      {
        "id": 1,
        "popular": false,
        "name": "Básico",
        "price": 499,
        "frequency": "pago único",
        "features": [
          "Módulo de Ventas y CRM",
          "Módulo de Inventario Básico",
          "Soporte por correo electrónico"
        ]
      },
      {
        "id": 2,
        "popular": true,
        "name": "Estándar",
        "price": 999,
        "frequency": "pago único",
        "features": [
          "Módulo de Ventas y CRM",
          "Módulo de Inventario Básico",
          "Módulo de Finanzas y Contabilidad",
          "Reportes personalizables",
          "Soporte prioritario por correo electrónico"
        ]
      },
      {
        "id": 3,
        "popular": false,
        "name": "Profesional",
        "price": 1499,
        "frequency": "pago único",
        "features": [
          "Módulo de Ventas y CRM",
          "Módulo de Inventario Básico",
          "Módulo de Finanzas y Contabilidad",
          "Módulo de Recursos Humanos",
          "Reportes personalizables",
          "Integraciones con API de terceros",
          "Soporte dedicado 24/7"
        ]
      }
    ],
    "featuresAndBenefits": [
      {
        "feature": "Gestión Centralizada",
        "benefit": "Accede a toda la información de tu negocio desde un único lugar, mejorando la toma de decisiones."
      },
      {
        "feature": "Procesos Automatizados",
        "benefit": "Reduce el trabajo manual y minimiza errores en facturación, inventario y más."
      },
      {
        "feature": "Escalabilidad",
        "benefit": "El sistema crece contigo, permitiéndote añadir nuevos módulos a medida que tu empresa se expande."
      }
    ]
  },
  {
    "id": 2,
    "slug": "desarrollo-web",
    "name": "Desarrollo Web Personalizado",
    "tagline": "Creamos la presencia digital que tu marca necesita.",
    "illustration": "/wep-mockup.png",
    "description": "Ofrecemos paquetes de desarrollo web que van desde sitios corporativos elegantes basados en plantillas hasta soluciones de e-commerce complejas y personalizadas, optimizadas para rendimiento y SEO.",
    "pricingTiers": [
      {
        "id": 1,
        "popular": false,
        "name": "Sitio Web Básico",
        "price": 750,
        "frequency": "pago único",
        "features": [
          "Diseño basado en plantilla premium",
          "Hasta 5 páginas",
          "Formulario de contacto",
          "Optimización SEO básica"
        ]
      },
      {
        "id": 2,
        "popular": true,
        "name": "Sitio Web Corporativo",
        "price": 1500,
        "frequency": "pago único",
        "features": [
          "Diseño personalizado y único",
          "Hasta 10 páginas",
          "Formulario de contacto",
          "Optimización SEO avanzada",
          "Integración con blog",
          "Capacitación de 1 hora para gestión"
        ]
      },
      {
        "id": 3,
        "popular": false,
        "name": "E-commerce Avanzado",
        "price": 3000,
        "frequency": "pago único",
        "features": [
          "Diseño de tienda online personalizado",
          "Páginas ilimitadas",
          "Tienda en línea completa",
          "Pasarelas de pago integradas",
          "Sistema de gestión de productos",
          "Optimización SEO para e-commerce",
          "Capacitación completa para gestión"
        ]
      }
    ],
    "featuresAndBenefits": [
      {
        "feature": "Diseño Responsivo",
        "benefit": "Tu sitio web se verá increíble y funcionará perfectamente en cualquier dispositivo (móvil, tablet, escritorio)."
      },
      {
        "feature": "Optimización SEO",
        "benefit": "Mejoramos tu visibilidad en buscadores como Google para atraer más clientes potenciales."
      },
      {
        "feature": "Autogestionable",
        "benefit": "Te entregamos un panel de control fácil de usar para que puedas actualizar tu contenido sin depender de nadie."
      }
    ]
  },
  {
    "id": 3,
    "slug": "aplicaciones-moviles",
    "name": "Aplicaciones Móviles a la Medida",
    "tagline": "Conecta con tus clientes dondequiera que estén.",
    "illustration": "/app-mockup.webp",
    "description": "Desarrollamos aplicaciones móviles nativas para iOS y Android, desde apps pre-construidas para necesidades específicas hasta soluciones totalmente personalizadas que resuelven problemas complejos del mercado empresarial.",
    "pricingTiers": [
      {
        "id": 1,
        "popular": false,
        "name": "App Pre-construida",
        "price": 2500,
        "frequency": "pago único",
        "features": [
          "Funcionalidad basada en plantilla",
          "Personalización de logo y colores",
          "Publicación en App Store y Play Store"
        ]
      },
      {
        "id": 2,
        "popular": true,
        "name": "App Personalizada",
        "price": 6000,
        "frequency": "pago único",
        "features": [
          "Diseño y desarrollo desde cero",
          "Funcionalidades a la medida del cliente",
          "Panel de administración web",
          "Integración con API externas",
          "Publicación en App Store y Play Store"
        ]
      },
      {
        "id": 3,
        "popular": false,
        "name": "Solución Empresarial",
        "price": "Contáctanos",
        "frequency": "",
        "features": [
          "Diseño y desarrollo avanzado",
          "Funcionalidades a la medida del cliente",
          "Panel de administración web",
          "Integración con sistemas internos (ERP, CRM)",
          "Publicación en App Store y Play Store",
          "Soporte y mantenimiento continuo",
          "Analíticas avanzadas de usuario"
        ]
      }
    ],
    "featuresAndBenefits": [
      {
        "feature": "Notificaciones Push",
        "benefit": "Mantén a tus usuarios informados y comprometidos enviando alertas y promociones directamente a sus teléfonos."
      },
      {
        "feature": "Experiencia de Usuario Nativa",
        "benefit": "Ofrece un rendimiento rápido y una interfaz fluida aprovechando al máximo las capacidades de cada sistema operativo."
      },
      {
        "feature": "Acceso Offline",
        "benefit": "Permite que tus usuarios accedan a funcionalidades clave de la aplicación incluso sin conexión a internet."
      }
    ]
  }
];


// 3. --- FUNCIONES ÚTILES ---

/**
 * Devuelve la lista completa de productos.
 * Ideal para la landing page.
 */
export function getAllProducts(): Product[] {
  return productsData;
}

/**
 * Devuelve un producto específico basado en su 'slug'.
 * Esencial para las páginas de detalle de cada producto.
 */
export function getProductById(id: number): Product | undefined {
  return productsData.find(product => product.id === id);
}

/**
 * Obtiene información del plan de precios basado en el ID del producto y el ID del plan.
 * 
 */

export function getPriceByProductAndTier(productId: number, tierId: number): PricingTier | undefined {
    const product = getProductById(productId);
    return product?.pricingTiers.find(tier => tier.id === tierId);
}