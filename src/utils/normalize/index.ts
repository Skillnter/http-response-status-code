/** A status code written as a string: exactly three digits, e.g. `"404"`. */
const STATUS_CODE_STRING = /^[1-9]\d{2}$/;

/**
 * Turns the input of a lookup or check into a status code number, or `undefined`.
 * Integers pass through; an exact three-digit string such as `"404"` becomes `404`
 * (as it did in 1.x, where lookups coerced their key), so a status read from a query
 * string or environment variable still works. Anything else (`" 404"`, `"404.0"`,
 * `404.5`, `null`, objects) gives `undefined`. Internal: not exported from the package.
 */
export function normalizeStatusCode(input: unknown): number | undefined {
  if (typeof input === "number") {
    return Number.isInteger(input) ? input : undefined;
  }
  if (typeof input === "string" && STATUS_CODE_STRING.test(input)) {
    return Number(input);
  }
  return undefined;
}
