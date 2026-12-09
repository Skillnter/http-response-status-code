import { ClassTypes, CODES, STATUS_REFERENCES } from "../../constants";
import { getStatusClass } from "../status";
import { normalizeStatusCode } from "../normalize";

/**
 * Determines whether the specified status code is informational (1xx). Never throws.
 * Classifies by range (RFC 9110 §15), so unregistered codes such as `199` count too.
 * @name Informational Code Check
 * @param {number} code - The code number of the status (e.g., `100`).
 * @returns {boolean} isInformational - `true` for any integer from 100 to 199, otherwise `false`. A three-digit string such as `"404"` is treated as the number.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.isInformational(100)); // true
 * console.log(STATUS_CODES.isInformational(200)); // false
 * console.log(STATUS_CODES.isInformational(999)); // false
 */
export function isInformational(code: number): boolean {
  return getStatusClass(code) === ClassTypes.INFORMATIONAL;
}

/**
 * Determines whether the specified status code is a success (2xx). Never throws.
 * Classifies by range (RFC 9110 §15), so unregistered codes such as `299` count too.
 * @name Success Code Check
 * @param {number} code - The code number of the status (e.g., `200`).
 * @returns {boolean} isSuccess - `true` for any integer from 200 to 299, otherwise `false`. A three-digit string such as `"404"` is treated as the number.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.isSuccess(200)); // true
 * console.log(STATUS_CODES.isSuccess(299)); // true
 * console.log(STATUS_CODES.isSuccess(999)); // false
 */
export function isSuccess(code: number): boolean {
  return getStatusClass(code) === ClassTypes.SUCCESS;
}

/**
 * Determines whether the specified status code is a redirection (3xx). Never throws.
 * Classifies by range (RFC 9110 §15), so unregistered codes such as `399` count too.
 * @name Redirection Code Check
 * @param {number} code - The code number of the status (e.g., `300`).
 * @returns {boolean} isRedirectional - `true` for any integer from 300 to 399, otherwise `false`. A three-digit string such as `"404"` is treated as the number.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.isRedirectional(301)); // true
 * console.log(STATUS_CODES.isRedirectional(404)); // false
 * console.log(STATUS_CODES.isRedirectional(999)); // false
 */
export function isRedirectional(code: number): boolean {
  return getStatusClass(code) === ClassTypes.REDIRECTION;
}

/**
 * Determines whether the specified status code is a client error (4xx). Never throws.
 * Classifies by range (RFC 9110 §15), so unregistered codes such as `499` count too.
 * @name Client Error Code Check
 * @param {number} code - The code number of the status (e.g., `400`).
 * @returns {boolean} isClientError - `true` for any integer from 400 to 499, otherwise `false`. A three-digit string such as `"404"` is treated as the number.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.isClientError(404)); // true
 * console.log(STATUS_CODES.isClientError(500)); // false
 * console.log(STATUS_CODES.isClientError(undefined)); // false
 */
export function isClientError(code: number): boolean {
  return getStatusClass(code) === ClassTypes.CLIENT_ERROR;
}

/**
 * Determines whether the specified status code is a server error (5xx). Never throws.
 * Classifies by range (RFC 9110 §15), so unregistered codes such as `599` count too.
 * @name Server Error Code Check
 * @param {number} code - The code number of the status (e.g., `500`).
 * @returns {boolean} isServerError - `true` for any integer from 500 to 599, otherwise `false`. A three-digit string such as `"404"` is treated as the number.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.isServerError(503)); // true
 * console.log(STATUS_CODES.isServerError(404)); // false
 * console.log(STATUS_CODES.isServerError(999)); // false
 */
export function isServerError(code: number): boolean {
  return getStatusClass(code) === ClassTypes.SERVER_ERROR;
}

/**
 * Determines whether this library knows the status code: every IANA-registered code plus
 * common non-standard ones (e.g. `122`, `419`, `420`). Never throws.
 * To accept only IANA-registered codes, use `isRegisteredStatusCode`.
 * @name Valid Code Check
 * @param {number} code - The code number of the status (e.g., `500`).
 * @returns {boolean} isValidStatusCode - `true` if the code is known to this library, otherwise `false`.
 * In TypeScript it also narrows `code` to a known status code.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.isValidStatusCode(500)); // true
 * console.log(STATUS_CODES.isValidStatusCode(419)); // true (non-standard)
 * console.log(STATUS_CODES.isValidStatusCode(999)); // false
 */
export function isValidStatusCode(code: number): code is CODES {
  const status = normalizeStatusCode(code);
  return (
    status !== undefined && Object.prototype.hasOwnProperty.call(CODES, status)
  );
}

/**
 * Determines whether the status code is registered in the IANA HTTP Status Code Registry.
 * Non-standard codes such as `122`, `419` and `420` return `false`. Never throws.
 * @name Registered Code Check
 * @param {number} code - The code number of the status (e.g., `404`).
 * @returns {boolean} isRegisteredStatusCode - `true` if IANA lists the code, otherwise `false`.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.isRegisteredStatusCode(404)); // true
 * console.log(STATUS_CODES.isRegisteredStatusCode(419)); // false
 */
export function isRegisteredStatusCode(code: number): boolean {
  const status = normalizeStatusCode(code);
  return (
    status !== undefined &&
    Object.prototype.hasOwnProperty.call(STATUS_REFERENCES, status)
  );
}

/**
 * Determines whether the specified status code represents an error (4xx or 5xx). Never throws.
 * @name Error Code Check
 * @param {number} code - The code number of the status (e.g., `404`).
 * @returns {boolean} isError - Returns `true` if the status code is a client (4xx) or server (5xx) error, otherwise returns `false`, including for unknown codes.
 *
 * @example
 * var STATUS_CODES = require('http-response-status-code');
 * console.log(STATUS_CODES.isError(404)); // True
 * console.log(STATUS_CODES.isError(503)); // True
 * console.log(STATUS_CODES.isError(200)); // False
 * console.log(STATUS_CODES.isError(999)); // False
 */
export function isError(code: number): boolean {
  return isClientError(code) || isServerError(code);
}
