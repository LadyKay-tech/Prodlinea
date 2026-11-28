/**
 * Prodlinea site configuration.
 *
 * contactEmail
 *   TODO: Confirmed Prodlinea contact address. Do not invent one.
 *   Used when bookingUrl is empty: Book a consultation becomes a mailto link.
 *
 * bookingUrl
 *   Where Book a consultation goes. https:// only.
 *   Temporarily https://x.com/Prodlinea until a real booking page exists.
 *   An https URL opens in a new tab with rel="noopener".
 *   When this and contactEmail are both empty, the button stays an anchor
 *   to the closing section.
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
