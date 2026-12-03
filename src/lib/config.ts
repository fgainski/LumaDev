/**
 * Configuración general del sitio.
 * Cambiá acá el número de WhatsApp, el mensaje por defecto y el dominio.
 */

/** Código de país + área, sin "+" ni espacios. En celulares de Argentina va el 9: 549 + 11 + número. */
export const WA_NUMBER = "5491136241612";

/** Mensaje que aparece escrito al abrir WhatsApp desde la web. */
export const WA_TEXT = "¡Hola LumaDev! Vi su web y quiero consultar por un proyecto.";

/** Arma un link de WhatsApp con un mensaje ya escrito. */
export const waLink = (text: string = WA_TEXT) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const WA_LINK = waLink();

/** Dominio final del sitio (se usa para la imagen al compartir en redes). */
export const SITE_URL = "https://lumadev.com.ar";

export const CONTACT = {
  email: "fgainski@gmail.com",
  linkedin: "https://www.linkedin.com/in/facundogainski/",
};
