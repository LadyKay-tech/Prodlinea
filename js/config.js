/**
 * Prodlinea site configuration.
 *
 * contactEmail
 *   Prodlinea enquiries go to theprodlinea@gmail.com for now.
 *   When bookingUrl is empty, Book a Number Review is a mailto link to this
 *   address with "Number Review" as the subject.
 *
 * bookingUrl
 *   A booking page, when there is one. When it is set, Book a Number Review
 *   opens it in a new tab instead of the email.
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
  contactEmail: "theprodlinea@gmail.com",
  bookingUrl: "",
  xUrl: "https://x.com/Prodlinea",
  linkedinUrl: "",
  basePath: "/"
};
