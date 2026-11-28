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
 *   URL prefix for where the site is published. Leave this as "".
 *   Local preview uses the domain root. On GitHub Pages the deploy script
 *   uses the project path GitHub reports (for example /Prodlinea).
 *   Set a path such as "/preview" only for a host GitHub does not report.
 *   A CNAME file overrides this and publishes at the domain root.
 *   Do not add a CNAME until the domain is confirmed.
 */
window.PRODLINEA_CONFIG = {
  contactEmail: "",
  bookingUrl: "",
  xUrl: "",
  linkedinUrl: "",
  basePath: ""
};
