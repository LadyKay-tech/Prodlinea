/**
 * Prodlinea site configuration.
 *
 * contactEmail
 *   TODO: Confirmed Prodlinea contact address. Do not invent one.
 *   When this is a valid address, Book a consultation is a mailto link.
 *   When it is empty, Book a consultation opens https://x.com/Prodlinea
 *   in a new tab.
 *
 * bookingUrl
 *   Kept for a future booking page. The button does not use it yet.
 *
 * xUrl
 *   Prodlinea profile on X. https://x.com/Prodlinea.
 *   Leave empty to hide the X link.
 *
 * linkedinUrl
 *   Prodlinea LinkedIn page. Leave empty and the link is omitted.
 *   Do not invent a URL.
 *
 * basePath
 *   URL prefix for where the site is published. "/" is the domain root
 *   at prodlinea.com. Do not set this to a project path such as /Prodlinea.
 */
window.PRODLINEA_CONFIG = {
  contactEmail: "",
  bookingUrl: "https://x.com/Prodlinea",
  xUrl: "https://x.com/Prodlinea",
  linkedinUrl: "",
  basePath: "/"
};
