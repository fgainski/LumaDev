/**
 * Configuración general del sitio.
 * Cambiá acá el número de WhatsApp y el dominio.
 * Los textos (incluido el mensaje que aparece escrito al abrir WhatsApp) están en src/i18n.
 */

/** Código de país + área, sin "+" ni espacios. En celulares de Argentina va el 9: 549 + 11 + número. */
export const WA_NUMBER = "5491136241612";

/** Arma un link de WhatsApp con un mensaje ya escrito. */
export const waLink = (text: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

/** Dominio final del sitio (se usa para la imagen al compartir en redes). */
export const SITE_URL = "https://lumadev.com.ar";

export const CONTACT = {
  email: "fgainski@gmail.com",
  linkedin: "https://www.linkedin.com/in/facundogainski/",
};
