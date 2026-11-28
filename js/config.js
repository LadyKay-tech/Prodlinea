/**
 * Prodlinea site configuration.
 *
 * contactEmail
 *   TODO: Replace the empty string with the confirmed Prodlinea contact
 *   email address. Do not invent an address.
 *   Used when bookingUrl is empty: booking links become mailto links.
 *   While both are empty, those links open the contact section, which
 *   reads "Email details coming soon."
 *
 * bookingUrl
 *   TODO: Confirmed URL for discovery calls and startup pitches.
 *   Leave empty until it exists. https:// only. Do not invent a URL.
 *
 * speedFigure
 *   TODO: Founder-approved speed figure. Leave this empty.
 *   Do not invent a number or a duration. When a figure is approved,
 *   set it here and the speed promise includes it.
 *
 * xUrl
 *   Prodlinea profile on X. Leave empty to hide the X link.
 *   Do not invent a handle or URL.
 *
 * linkedinUrl
 *   Prodlinea LinkedIn page. Leave empty to show "LinkedIn coming soon".
 *   Do not invent a URL.
 *
 * basePath
 *   URL prefix for where the site is published. Leave this as "".
 *   Local preview uses the domain root. On GitHub Pages the deploy script
 *   uses the project path GitHub reports (for example /Prodlinea).
 *   Set a path such as "/preview" only if you publish the files yourself
 *   under a prefix GitHub does not report.
 *   A CNAME file overrides this and publishes at the domain root. Adding
 *   that file is the only change a custom domain needs. Do not add a
 *   CNAME until the domain is confirmed.
 */
window.PRODLINEA_CONFIG = {
  contactEmail: "",
  bookingUrl: "",
  speedFigure: "",
  xUrl: "",
  linkedinUrl: "",
  basePath: ""
};
