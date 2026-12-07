/**
 * The IANA HTTP Status Code Registry, the authoritative list of registered status codes.
 * @constant {string} STATUS_REGISTRY_URL
 */
export const STATUS_REGISTRY_URL =
  "https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml";

/**
 * Base URL of RFC documents on the RFC Editor site.
 * @constant {string} RFC_EDITOR_BASE_URL
 */
export const RFC_EDITOR_BASE_URL = "https://www.rfc-editor.org/rfc/";

/**
 * The specification that defines each registered status code, as listed in the IANA
 * HTTP Status Code Registry: the RFC document, and the section when the registry names one.
 * Append to `RFC_EDITOR_BASE_URL`. Codes that are not registered (e.g. 122, 419, 420)
 * have no entry.
 * @constant {Object<number, string>} STATUS_REFERENCES
 */
export const STATUS_REFERENCES: { [code: number]: string } = {
  100: "rfc9110.html#section-15.2.1",
  101: "rfc9110.html#section-15.2.2",
  102: "rfc2518.html",
  103: "rfc8297.html",
  200: "rfc9110.html#section-15.3.1",
  201: "rfc9110.html#section-15.3.2",
  202: "rfc9110.html#section-15.3.3",
  203: "rfc9110.html#section-15.3.4",
  204: "rfc9110.html#section-15.3.5",
  205: "rfc9110.html#section-15.3.6",
  206: "rfc9110.html#section-15.3.7",
  207: "rfc4918.html",
  208: "rfc5842.html",
  226: "rfc3229.html",
  300: "rfc9110.html#section-15.4.1",
  301: "rfc9110.html#section-15.4.2",
  302: "rfc9110.html#section-15.4.3",
  303: "rfc9110.html#section-15.4.4",
  304: "rfc9110.html#section-15.4.5",
  305: "rfc9110.html#section-15.4.6",
  306: "rfc9110.html#section-15.4.7",
  307: "rfc9110.html#section-15.4.8",
  308: "rfc9110.html#section-15.4.9",
  400: "rfc9110.html#section-15.5.1",
  401: "rfc9110.html#section-15.5.2",
  402: "rfc9110.html#section-15.5.3",
  403: "rfc9110.html#section-15.5.4",
  404: "rfc9110.html#section-15.5.5",
  405: "rfc9110.html#section-15.5.6",
  406: "rfc9110.html#section-15.5.7",
  407: "rfc9110.html#section-15.5.8",
  408: "rfc9110.html#section-15.5.9",
  409: "rfc9110.html#section-15.5.10",
  410: "rfc9110.html#section-15.5.11",
  411: "rfc9110.html#section-15.5.12",
  412: "rfc9110.html#section-15.5.13",
  413: "rfc9110.html#section-15.5.14",
  414: "rfc9110.html#section-15.5.15",
  415: "rfc9110.html#section-15.5.16",
  416: "rfc9110.html#section-15.5.17",
  417: "rfc9110.html#section-15.5.18",
  418: "rfc9110.html#section-15.5.19",
  421: "rfc9110.html#section-15.5.20",
  422: "rfc9110.html#section-15.5.21",
  423: "rfc4918.html",
  424: "rfc4918.html",
  425: "rfc8470.html",
  426: "rfc9110.html#section-15.5.22",
  428: "rfc6585.html",
  429: "rfc6585.html",
  431: "rfc6585.html",
  451: "rfc7725.html",
  500: "rfc9110.html#section-15.6.1",
  501: "rfc9110.html#section-15.6.2",
  502: "rfc9110.html#section-15.6.3",
  503: "rfc9110.html#section-15.6.4",
  504: "rfc9110.html#section-15.6.5",
  505: "rfc9110.html#section-15.6.6",
  506: "rfc2295.html",
  507: "rfc4918.html",
  508: "rfc5842.html",
  510: "rfc2774.html",
  511: "rfc6585.html",
};
