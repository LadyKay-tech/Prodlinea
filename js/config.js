/**
 * Prodlinea site configuration.
 *
 * contactEmail
 *   TODO: Confirmed Prodlinea contact address. Do not invent one.
 *   Used when bookingUrl is empty: Book a consultation becomes a mailto link.
 *
 * bookingUrl
 *   TODO: Confirmed booking URL. Leave empty until it exists.
 *   https:// only. Do not invent a URL.
 *   When this and contactEmail are both empty, Book a consultation stays an
 *   anchor to the closing section.
 *
 * xUrl
 *   Prodlinea profile on X. Leave empty to hide the X link.
 *   Do not invent a handle or URL.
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
  bookingUrl: "",
  xUrl: "",
  linkedinUrl: "",
  basePath: "/"
};
