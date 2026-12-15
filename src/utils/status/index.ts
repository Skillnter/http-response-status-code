import {
  HTTP_STATUS_CODES,
  HTTP_STATUS_DESCRIPTION,
  HTTP_STATUS_NAMES,
  ClassLimits,
  RFC_EDITOR_BASE_URL,
  STATUS_REFERENCES,
  STATUS_REGISTRY_URL,
} from "../../constants";
import { HttpStatusClass } from "../../interfaces";
import { normalizeStatusCode } from "../normalize";

/**
 * Returns the HTTP status code from a status code name. Never throws.
 * Deprecated pre-2.0.0 names (e.g. `"UNPROCESSABLE_ENTITY"`) still resolve.
 * @name Get Status Code
 * @param {string} name - The name of the status code (e.g., `"IM_A_TEAPOT"`).
 * @returns {number | undefined} code - The code number of the status, or `undefined` if the name is unknown.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.getStatusCode("IM_A_TEAPOT")); // 418
 * console.log(STATUS_CODES.getStatusCode("NOT_A_STATUS")); // undefined
 */
export function getStatusCode(name: string): number | undefined {
  if (
    typeof name === "string" &&
    Object.prototype.hasOwnProperty.call(HTTP_STATUS_CODES, name)
  ) {
    return HTTP_STATUS_CODES[name];
  }
  return undefined;
}

/**
 * Returns the HTTP status code name from a status code (e.g., `418`). Never throws.
 * Always returns the RFC 9110 name (e.g. `"UNPROCESSABLE_CONTENT"` for `422`).
 * @name Get Status Name
 * @param {number} code - The code number of the status (e.g., `418`).
 * @returns {string | undefined} name - The name of the status code, or `undefined` if the code is unknown.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.getStatusName(418)); // "IM_A_TEAPOT"
 * console.log(STATUS_CODES.getStatusName(999)); // undefined
 */
export function getStatusName(code: number): string | undefined {
  const status = normalizeStatusCode(code);
  if (
    status !== undefined &&
    Object.prototype.hasOwnProperty.call(HTTP_STATUS_NAMES, status)
  ) {
    return HTTP_STATUS_NAMES[status];
  }
  return undefined;
}

/**
 * Returns the reason phrase of an HTTP status code (e.g., `"Not Found"` for `404`),
 * as defined in RFC 9110 for the codes it covers. Never throws.
 * @name Get Status Description
 * @param {number} code - The code number of the status (e.g., `418`).
 * @returns {string | undefined} description - The reason phrase, or `undefined` if the code is unknown.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.getStatusDescription(500)); // "Internal Server Error"
 * console.log(STATUS_CODES.getStatusDescription(999)); // undefined
 */
export function getStatusDescription(code: number): string | undefined {
  const status = normalizeStatusCode(code);
  if (
    status !== undefined &&
    Object.prototype.hasOwnProperty.call(HTTP_STATUS_DESCRIPTION, status)
  ) {
    return HTTP_STATUS_DESCRIPTION[status];
  }
  return undefined;
}

/**
 * Returns the class (category) of an HTTP status code. Never throws.
 * Codes are classified by range (RFC 9110 §15), so codes that are not
 * registered but fall inside a class (e.g., `299`) are still classified.
 * @name Get Status Class
 * @param {number} code - The code number of the status (e.g., `404`).
 * @returns {HttpStatusClass | undefined} statusClass - `"Informational"`, `"Success"`, `"Redirectional"`, `"ClientError"` or `"ServerError"`, or `undefined` if the code is not an integer between 100 and 599.
 * A three-digit string such as `"404"` is treated as the number.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.getStatusClass(404)); // "ClientError"
 * console.log(STATUS_CODES.getStatusClass(299)); // "Success"
 * console.log(STATUS_CODES.getStatusClass(999)); // undefined
 */
export function getStatusClass(code: number): HttpStatusClass | undefined {
  const status = normalizeStatusCode(code);
  if (status === undefined) {
    return undefined;
  }
  for (const type of Object.keys(ClassLimits)) {
    if (status >= ClassLimits[type].MIN && status <= ClassLimits[type].MAX) {
      return type as HttpStatusClass;
    }
  }
  return undefined;
}

/**
 * Returns the URL of the specification that defines an HTTP status code, as listed in the
 * IANA HTTP Status Code Registry: the RFC section on rfc-editor.org (e.g. RFC 9110,
 * Section 15.5.5 for `404`). Never throws: codes that are not registered, such as
 * non-standard `419` or `999`, return the URL of the IANA registry itself.
 * Useful as the `type` of an RFC 9457 Problem Details response, or as a documentation link.
 * @name Get Status Reference URL
 * @param {number} code - The code number of the status (e.g., `404`).
 * @returns {string} url - The specification URL, or the IANA registry URL for unregistered codes.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.getStatusReferenceUrl(404));
 * // "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.5"
 * console.log(STATUS_CODES.getStatusReferenceUrl(429));
 * // "https://www.rfc-editor.org/rfc/rfc6585.html"
 */
export function getStatusReferenceUrl(code: number): string {
  const status = normalizeStatusCode(code);
  if (
    status !== undefined &&
    Object.prototype.hasOwnProperty.call(STATUS_REFERENCES, status)
  ) {
    return `${RFC_EDITOR_BASE_URL}${STATUS_REFERENCES[status]}`;
  }
  return STATUS_REGISTRY_URL;
}
