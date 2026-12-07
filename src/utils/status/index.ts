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

/**
 * Returns the HTTP status code from status code name.
 * @name Get Status Code
 * @param {string} name - The name of the status code (e.g., `"IM_A_TEAPOT"`).
 * @returns {number} code -  The code number of the status if code exists.
 * @throws {Error} An error object if something goes wrong, containing details about the issue.
 * In 2.0.0 this will return `undefined` instead of throwing.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.getStatusCode("IM_A_TEAPOT")); // 418
 */
export function getStatusCode(name: string): number {
  if (Object.prototype.hasOwnProperty.call(HTTP_STATUS_CODES, `${name}`)) {
    return HTTP_STATUS_CODES[name];
  }
  throw new Error(`Status code does not exist: ${name}`);
}

/**
 * Returns the HTTP status code name from status code (e.g., `418`).
 * @name Get Status Name
 * @param {number} code - The code number of the status (e.g., `418`).
 * @returns {string} name - The name of the status code if name exists.
 * @throws {Error} An error object if something goes wrong, containing details about the issue.
 * In 2.0.0 this will return `undefined` instead of throwing.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.getStatusName(418)); // "IM_A_TEAPOT"
 */
export function getStatusName(code: number): string {
  if (Object.prototype.hasOwnProperty.call(HTTP_STATUS_NAMES, code)) {
    return HTTP_STATUS_NAMES[code];
  }
  throw new Error(`Status code does not exist: ${code}`);
}

/**
 * Returns the status description from HTTP status code (e.g., 418).
 * @name Get Status Description
 * @param {number} code - The code number of the status (e.g., `418`).
 * @returns {string} description - The description of the status code if code exists.
 * @throws {Error} An error object if something goes wrong, containing details about the issue.
 * In 2.0.0 this will return `undefined` instead of throwing.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.getStatusDescription(500)); // "Internal Server Error"
 */
export function getStatusDescription(code: number): string {
  if (Object.prototype.hasOwnProperty.call(HTTP_STATUS_DESCRIPTION, code)) {
    return HTTP_STATUS_DESCRIPTION[code];
  }
  throw new Error(`Status code does not exist: ${code}`);
}

/**
 * Returns the class (category) of an HTTP status code. Never throws.
 * Codes are classified by range (RFC 9110 §15), so codes that are not
 * registered but fall inside a class (e.g., `299`) are still classified.
 * @name Get Status Class
 * @param {number} code - The code number of the status (e.g., `404`).
 * @returns {HttpStatusClass | undefined} statusClass - `"Informational"`, `"Success"`, `"Redirectional"`, `"ClientError"` or `"ServerError"`, or `undefined` if the code is not an integer between 100 and 599.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.getStatusClass(404)); // "ClientError"
 * console.log(STATUS_CODES.getStatusClass(299)); // "Success"
 * console.log(STATUS_CODES.getStatusClass(999)); // undefined
 */
export function getStatusClass(code: number): HttpStatusClass | undefined {
  if (typeof code !== "number" || !Number.isInteger(code)) {
    return undefined;
  }
  for (const type of Object.keys(ClassLimits)) {
    if (code >= ClassLimits[type].MIN && code <= ClassLimits[type].MAX) {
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
  if (
    typeof code === "number" &&
    Object.prototype.hasOwnProperty.call(STATUS_REFERENCES, code)
  ) {
    return `${RFC_EDITOR_BASE_URL}${STATUS_REFERENCES[code]}`;
  }
  return STATUS_REGISTRY_URL;
}
