/**
 * Status names used before 2.0.0, mapped to the RFC 9110 name that replaced them.
 * The old names still resolve to the same code (in `getStatusCode`, `toResponseInit`
 * and as exported constants), but `getStatusName` returns only the RFC 9110 name.
 * They will be removed in a future major version.
 * @constant {Object<string, string>} DEPRECATED_STATUS_NAMES
 */
export const DEPRECATED_STATUS_NAMES: { readonly [oldName: string]: string } =
  Object.freeze({
    MOVED_TEMPORARILY: "FOUND",
    REQUEST_TOO_LONG: "CONTENT_TOO_LARGE",
    REQUEST_URI_TOO_LONG: "URI_TOO_LONG",
    REQUESTED_RANGE_NOT_SATISFIABLE: "RANGE_NOT_SATISFIABLE",
    UNPROCESSABLE_ENTITY: "UNPROCESSABLE_CONTENT",
  });
