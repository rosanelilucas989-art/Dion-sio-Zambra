/**
 * CONFIGURACIÓN COMERCIAL DE ARTEPAPEL 3D
 *
 * Para conectar tu propio checkout, reemplaza el valor de CHECKOUT_URL
 * por el enlace completo de tu pasarela de pago (por ejemplo: Hotmart,
 * Kiwify, Stripe, PayPal, etc.).
 */
export const SALES_CONFIG = {
  brandName: 'ArtePapel 3D',
  planName: 'PLAN COMPLETO',
  priceFormatted: 'US$ 9,99',
  priceCurrency: 'US$',
  priceAmount: '9,99',
  paymentNote: 'pago único',

  /**
   * REEMPLAZA ESTE ENLACE CON TU PROPIO CHECKOUT:
   * Ejemplo: 'https://tu-checkout.com/plan-completo'
   */
  checkoutUrl: '#tu-enlace-de-checkout',

  /**
   * Opcional: Reemplaza con tu enlace de soporte por WhatsApp si deseas activarlo.
   * Ejemplo: 'https://wa.me/5210000000000?text=Hola%2C%20tengo%20dudas%20sobre%20el%20Plan%20Completo.'
   */
  whatsappSupportUrl: '#contacto-soporte',
} as const;
