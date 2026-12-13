# HTTP Response Status Code

All HTTP Status Codes from [Wikipedia - List of HTTP status codes](https://en.wikipedia.org/wiki/List_of_HTTP_status_codes)
<!-- Package, Size & License -->

[![npm version](https://img.shields.io/npm/v/http-response-status-code?color=brightgreen)](https://www.npmjs.com/package/http-response-status-code)
![npm](https://img.shields.io/npm/dy/http-response-status-code)
[![Bundle Size](https://img.shields.io/bundlejs/size/http-response-status-code)](https://bundlejs.com/?q=http-response-status-code)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](https://www.npmjs.com/package/http-response-status-code)
[![GitHub license](https://img.shields.io/github/license/skillnter/http-response-status-code?color=brightgreen)](LICENSE)<!-- Package, Size & License --><!-- CI, Quality & Security -->
![GitHub Workflow Status](https://img.shields.io/github/actions/workflow/status/skillnter/http-response-status-code/main.yml)
[![Codacy Badge](https://app.codacy.com/project/badge/Coverage/7d55170d359c475e9e586fd00e00841e)](https://app.codacy.com/gh/Skillnter/http-response-status-code/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_coverage)
[![Codacy Badge](https://app.codacy.com/project/badge/Grade/7d55170d359c475e9e586fd00e00841e)](https://app.codacy.com/gh/Skillnter/http-response-status-code/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)
[![Socket Badge](https://socket.dev/api/badge/npm/package/http-response-status-code/)](https://socket.dev/npm/package/http-response-status-code/overview/)
[![Known Vulnerabilities](https://snyk.io/test/npm/http-response-status-code/badge.svg)](https://snyk.io/test/npm/http-response-status-code)
[![GitHub Issues](https://img.shields.io/github/issues/Skillnter/http-response-status-code)](https://github.com/Skillnter/http-response-status-code/issues)<!-- CI, Quality & Security -->
---

<!-- Runtimes & Compatibility -->

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-000000?logo=bun&logoColor=white)
![Deno](https://img.shields.io/badge/Deno-000000?logo=deno&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-F38020?logo=cloudflareworkers&logoColor=white)
![Vercel Edge](https://img.shields.io/badge/Vercel%20Edge-000000?logo=vercel&logoColor=white)
![Web Standards](https://img.shields.io/badge/Web%20Standards-Fetch%20API-0284c7)
![Node Agnostic](https://img.shields.io/badge/Runtime-Node--Agnostic-22c55e)<!-- Runtimes & Compatibility --><!-- Specs, Types & Docs -->
![NPM Type Definitions](https://img.shields.io/npm/types/http-response-status-code)
![Module](https://img.shields.io/badge/Module-ESM%20%2B%20CJS-blue)
![RFC 9110](https://img.shields.io/badge/RFC%209110-HTTP%20Semantics-6366f1)<!-- Specs, Types & Docs --><!-- Sponsorship & Funding -->
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-121013?logo=github&logoColor=white)](https://skillnter.github.io/http-response-status-code/)
[![Github Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-30363D?&logo=GitHub-Sponsors&logoColor=EA4AAA)](https://github.com/sponsors/Skillnter)
[![Open Collective](https://img.shields.io/badge/Open%20Collective-3385FF?logo=open-collective&logoColor=white)](https://opencollective.com/skillnter)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/skillnter)
[![Patreon](https://img.shields.io/badge/Patreon-F96854?logo=patreon&logoColor=white)](https://www.patreon.com/skillnter)
[![PayPal](https://img.shields.io/badge/PayPal-003087?logo=paypal&logoColor=fff)](https://www.paypal.me/skillnte)
[![Tidelift](https://img.shields.io/badge/Tidelift-Enterprise-F6914D)](https://tidelift.com/subscription/pkg/npm-http-response-status-code?utm_source=npm-http-response-status-code&utm_medium=referral&utm_campaign=readme)<!-- Sponsorship & Funding -->

## Features

- **Zero Dependencies**: Pure, lightweight utility with 0 external runtime dependencies.
- **Web Standard & Fetch API Ready**: Native `toResponseInit` helper compatible with standard `ResponseInit` (Next.js, Remix, Cloudflare Workers, Hono, Bun, Deno).
- **100% Test Coverage**: Thoroughly tested across all status codes, mappings, and boundary cases.
- **Tree-Shakeable**: Import only what you use with zero extra bloat in your bundle.
- **TypeScript First**: Full, accurate TypeScript definitions and autocomplete out of the box.
- **Comprehensive Toolset**: Retrieve codes, names, reason phrases, category validators (`isSuccess`, `isClientError`, `isError`, etc.), status classes (`getStatusClass`), specification links (`getStatusReferenceUrl`), and categorized code lists.

## Table of Content

- [Features](#features)
- [Installation](#installation)
- [Usage](#usage-example)
- [Framework Integration](#framework-integration)
- [AI Agent Integration](#ai-agent-integration)
- [Toolset Overview](#toolset-overview)
  - [1. Get Status Code](#1-get-status-code)
  - [2. Get Status Name](#2-get-status-name)
  - [3. Get Status Description](#3-get-status-description)
  - [4. Informational Code Check](#4-informational-code-check)
  - [5. List Informational Codes](#5-list-informational-codes)
  - [6. Success Code Check](#6-success-code-check)
  - [7. List Success Codes](#7-list-success-codes)
  - [8. Redirection Code Check](#8-redirection-code-check)
  - [9. List Redirection Codes](#9-list-redirection-codes)
  - [10. Client Error Code Check](#10-client-error-code-check)
  - [11. List Client Side Error Codes](#11-list-client-side-error-codes)
  - [12. Server Error Code Check](#12-server-error-code-check)
  - [13. List Server Side Error Codes](#13-list-server-side-error-codes)
  - [14. Valid Code Check](#14-valid-code-check)
  - [15. Web Standard Response Object Helper](#15-web-standard-response-object-helper)
  - [16. Get Status Class](#16-get-status-class)
  - [17. Error Code Check](#17-error-code-check)
  - [18. Get Status Reference URL](#18-get-status-reference-url)
- [Migrating from 1.x](#migrating-from-1x)
- [Status Codes](#status-codes)
- [People](#people)
- [Sponsorship & Support](#sponsorship--support)
- [License](#license)

## Installation

```console
npm install http-response-status-code
```

## Usage ([Example][runkit])

```javascript
var STATUS_CODES = require("http-response-status-code");
// OR
import STATUS_CODES from "http-response-status-code"; // since 2.0.0
// OR
import * as STATUS_CODES from "http-response-status-code";
// OR
import { OK, getStatusName, CODES } from "http-response-status-code";

console.log(STATUS_CODES.getStatusName(STATUS_CODES.OK));
// OK

console.log(getStatusName(OK));
// OK

console.log(OK);
// 200

console.log(
  STATUS_CODES.getStatusDescription(STATUS_CODES.INTERNAL_SERVER_ERROR),
);
// Internal Server Error

console.log(STATUS_CODES.getStatusCode("IM_A_TEAPOT"));
// 418

console.log(STATUS_CODES.CODES.HTTP_CODE_200);
// 200

res.status(STATUS_CODES.INTERNAL_SERVER_ERROR).end();
// OR
res.status(STATUS_CODES.CODES.HTTP_CODE_500).end();

res
  .status(STATUS_CODES.BAD_REQUEST)
  .send(STATUS_CODES.getStatusDescription(STATUS_CODES.BAD_REQUEST));
// OR
res
  .status(STATUS_CODES.CODES.HTTP_CODE_400)
  .send(STATUS_CODES.getStatusDescription(STATUS_CODES.CODES.HTTP_CODE_400));

res
  .status(STATUS_CODES.getStatusCode("NOT_FOUND"))
  .sendFile("/absolute/path/to/404.png");
// OR
res
  .status(STATUS_CODES.CODES.HTTP_CODE_404)
  .sendFile("/absolute/path/to/404.png");

console.log(STATUS_CODES.toResponseInit(STATUS_CODES.OK));
// { status: 200, statusText: "OK" }

// In Fetch API / Web Standard environments (e.g., Cloudflare Workers, Next.js, Hono, Node 18+)
new Response("Hello World", STATUS_CODES.toResponseInit(STATUS_CODES.OK));
```

## Framework Integration

Easily integrate `http-response-status-code` across modern web runtimes and backend frameworks:

### Next.js (App Router Route Handlers)

```typescript
import { OK, NOT_FOUND, toResponseInit } from "http-response-status-code";

export async function GET() {
  return Response.json({ message: "Hello World" }, toResponseInit(OK));
}
```

### Hono / Cloudflare Workers

```typescript
import { Hono } from "hono";
import { OK, toResponseInit } from "http-response-status-code";

const app = new Hono();

// Hono handlers can return a standard Response. (c.newResponse() types its
// status as Hono's own StatusCode union, which a plain number doesn't match.)
app.get("/", () => {
  return new Response("All good", toResponseInit(OK));
});
```

### Express / Fastify

```javascript
const {
  BAD_REQUEST,
  getStatusDescription,
} = require("http-response-status-code");

app.get("/api", (req, res) => {
  res.status(BAD_REQUEST).send(getStatusDescription(BAD_REQUEST));
});
```

### Going further: structured error responses

Status codes tell clients _what_ went wrong; a consistent error body tells them _why_. If you're hand-writing `res.status(400).json({ ... })` in every route, [`http-error-kit`](https://www.npmjs.com/package/http-error-kit) builds on this package to give you typed, throwable errors (`throw new NotFoundError(...)`) and [RFC 9457 Problem Details](https://www.rfc-editor.org/rfc/rfc9457) responses, with ready-made middleware for Express, Fastify, NestJS, Hono, Koa, Next.js and more under [`@wthek/*`](https://www.npmjs.com/org/wthek).

## AI Agent Integration

When building with AI coding assistants (Claude Code, Cursor, GitHub Copilot, Antigravity, Devin), add this instruction to your project's `.cursorrules`, `.github/copilot-instructions.md`, or system prompt:

```markdown
### HTTP Status Code Rule

- Always import named status code constants from `http-response-status-code` instead of hardcoding numeric literals (e.g., `import { OK, NOT_FOUND, BAD_REQUEST } from "http-response-status-code"`).
- For Fetch API, Next.js App Router, Hono, or Cloudflare Workers responses, use `toResponseInit(STATUS_CODE, { headers })`.
- Use category validators (`isClientError(code)`, `isServerError(code)`) rather than manual numeric range checks.
```

Machine-readable instructions are also available in [llms.txt](llms.txt).

**Prefer tools over rules?** [`@wthek/mcp`](https://www.npmjs.com/package/@wthek/mcp) is an MCP server that lets your agent look up status codes and headers, audit your routes for error-handling mistakes, and fetch verified framework recipes. Add it with one line: `npx @wthek/mcp`.

## Toolset Overview

### 1. Get Status Code

Returns the HTTP status code from status code name.

#### Parameters

- `name` (`String`): The name of the status code (e.g., `"IM_A_TEAPOT"`).

#### Returns

- `code` (`number`): The code number of the status if code exists.
- `undefined` if the input is not a known status. Never throws (since 2.0.0).

### Example ([Stackblitz][getStatusCode])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.getStatusCode("IM_A_TEAPOT")); // 418
```

### 2. Get Status Name

Returns the HTTP status code name from status code (e.g., `418`).

#### Parameters

- `code` (`number`): The code number of the status (e.g., `418`).

#### Returns

- `name` (`String`): The name of the status code if name exists.
- `undefined` if the input is not a known status. Never throws (since 2.0.0).

### Example ([Stackblitz][getStatusName])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.getStatusName(418)); // "IM_A_TEAPOT"
```

### 3. Get Status Description

Returns the status description from HTTP status code (e.g., `418`).

#### Parameters

- `code` (`number`): The code number of the status (e.g., `418`).

#### Returns

- `name` (`String`): The description of the status code if code exists.
- `undefined` if the input is not a known status. Never throws (since 2.0.0).

### Example ([Stackblitz][getStatusDescription])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.getStatusDescription(500)); // "Internal Server Error"
```

### 4. Informational Code Check

Determines whether the specified status code represents an informational status.

#### Parameters

- `code` (`number`): The code number of the status (e.g., `100`).

#### Returns

- `isInformational` (`boolean`): Returns `true` if the status code represents a informational status code (1xx), otherwise returns `false`.
  Codes are classified by range, so a code in the class that this library does not list still returns `true` (e.g., `isSuccess(299)`); anything else, including unknown codes, returns `false`. Never throws (since 2.0.0).

### Example ([Stackblitz][isInformational])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.isInformational(100)); // True
console.log(STATUS_CODES.isInformational(200)); // False
```

### 5. List Informational Codes

Provides a list of all the informational HTTP status codes.

#### Returns

- `result` (`number[]`): An array of all the informational HTTP status codes.

### Example ([Stackblitz][getInformationalCodes])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.getInformationalCodes()); // [100, 101, ...]
```

### 6. Success Code Check

Determines whether the specified status code represents a success status.

#### Parameters

- `code` (`number`): The code number of the status (e.g., `200`).

#### Returns

- `isSuccess` (`boolean`): Returns `true` if the status code represents a success status code (2xx), otherwise returns `false`.
  Codes are classified by range, so a code in the class that this library does not list still returns `true` (e.g., `isSuccess(299)`); anything else, including unknown codes, returns `false`. Never throws (since 2.0.0).

### Example ([Stackblitz][isSuccess])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.isSuccess(200)); // True
console.log(STATUS_CODES.isSuccess(100)); // False
```

### 7. List Success Codes

Provides a list of all the success HTTP status codes.

#### Returns

- `result` (`number[]`): An array of all the success HTTP status codes.

### Example ([Stackblitz][getSuccessCodes])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.getSuccessCodes()); // [200, 201, ...]
```

### 8. Redirection Code Check

Determines whether the specified status code represents a redirection status.

#### Parameters

- `code` (`number`): The code number of the status (e.g., `300`).

#### Returns

- `isRedirectional` (`boolean`): Returns `true` if the status code represents a redirection status code (3xx), otherwise returns `false`.
  Codes are classified by range, so a code in the class that this library does not list still returns `true` (e.g., `isSuccess(299)`); anything else, including unknown codes, returns `false`. Never throws (since 2.0.0).

### Example ([Stackblitz][isRedirectional])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.isRedirectional(300)); // True
console.log(STATUS_CODES.isRedirectional(100)); // False
```

### 9. List Redirection Codes

Provides a list of all the redirection HTTP status codes.

#### Returns

- `result` (`number[]`): An array of all the redirection HTTP status codes.

### Example ([Stackblitz][getRedirectionalCodes])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.getRedirectionalCodes()); // [300, 301, ...]
```

### 10. Client Error Code Check

Determines whether the specified status code represents a client side error status.

#### Parameters

- `code` (`number`): The code number of the status (e.g., `400`).

#### Returns

- `isClientError` (`boolean`): Returns `true` if the status code represents a client side error code (4xx), otherwise returns `false`.
  Codes are classified by range, so a code in the class that this library does not list still returns `true` (e.g., `isSuccess(299)`); anything else, including unknown codes, returns `false`. Never throws (since 2.0.0).

### Example ([Stackblitz][isClientError])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.isClientError(400)); // True
console.log(STATUS_CODES.isClientError(100)); // False
```

### 11. List Client Side Error Codes

Provides a list of all the client side error HTTP status codes.

#### Returns

- `result` (`number[]`): An array of all the client side error HTTP status codes.

### Example ([Stackblitz][getClientErrorCodes])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.getClientErrorCodes()); // [400, 401, ...]
```

### 12. Server Error Code Check

Determines whether the specified status code represents a server side error status.

#### Parameters

- `code` (`number`): The code number of the status (e.g., `500`).

#### Returns

- `isServerError` (`boolean`): Returns `true` if the status code represents a server side error code (5xx), otherwise returns `false`.
  Codes are classified by range, so a code in the class that this library does not list still returns `true` (e.g., `isSuccess(299)`); anything else, including unknown codes, returns `false`. Never throws (since 2.0.0).

### Example ([Stackblitz][isServerError])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.isServerError(500)); // True
console.log(STATUS_CODES.isServerError(100)); // False
```

### 13. List Server Side Error Codes

Provides a list of all the server side error HTTP status codes.

#### Returns

- `result` (`number[]`): An array of all the server side error HTTP status codes.

### Example ([Stackblitz][getServerErrorCodes])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.getServerErrorCodes()); // [500, 501, ...]
```

### 14. Valid Code Check

Validates whether the provided status code is recognized as valid.

#### Parameters

- `code` (`number`): The code number of the status (e.g., `500`).

#### Returns

- `isValidStatusCode` (`boolean`): Returns `true` if the code is one this library knows (it is in `CODES`, including the unofficial `122`, `419` and `420`), otherwise returns `false`. Never throws.
  In TypeScript it is a type guard: inside `if (isValidStatusCode(code))`, `code` is narrowed to a known status code.

To accept only codes in the [IANA HTTP Status Code Registry](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml), use `isRegisteredStatusCode` (since 2.0.0):

### Example ([Stackblitz][isValidStatusCode])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.isValidStatusCode(500)); // True
console.log(STATUS_CODES.isValidStatusCode(999)); // False
console.log(STATUS_CODES.isValidStatusCode(419)); // True (known, unofficial)
console.log(STATUS_CODES.isRegisteredStatusCode(419)); // False (not IANA-registered)
```

### 15. Web Standard Response Object Helper

Returns an object compatible with the Fetch API `ResponseInit` (`{ status: number, statusText: string }`).

#### Parameters

- `code` (`number | string`): The code number of the status (e.g., `200` or `OK`) or status name (e.g., `"OK"`).
- `init` (`Record<string, any>`, optional): Additional properties to merge (e.g., `headers`, custom `statusText`).

#### Returns

- `result` (`IResponseInit`): An object containing `status` and `statusText`, merged with any extra options provided.
- `Error`: Thrown if the code or name is unknown, since an invalid status cannot build a valid `Response`.
- `RangeError`: Thrown for informational (1xx) codes (since 2.0.0). The Fetch API `Response` constructor only accepts 200–599.

`204`, `205` and `304` are null-body statuses: pass `null` as the body (`new Response(null, toResponseInit(NO_CONTENT))`), or `Response` throws.

### Example ([Stackblitz][toResponseInit])

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.toResponseInit(STATUS_CODES.OK));
// { status: 200, statusText: "OK" }

console.log(
  STATUS_CODES.toResponseInit(STATUS_CODES.NOT_FOUND, {
    headers: { "Content-Type": "application/json" },
  }),
);
// { headers: { "Content-Type": "application/json" }, status: 404, statusText: "Not Found" }
```

### 16. Get Status Class

Returns the class (category) of an HTTP status code. Codes are classified by range ([RFC 9110 §15](https://www.rfc-editor.org/rfc/rfc9110#section-15)), so a code that is not registered but falls inside a class (e.g., `299`) is still classified. Never throws.

#### Parameters

- `code` (`number`): The code number of the status (e.g., `404`).

#### Returns

- `statusClass` (`HttpStatusClass | undefined`): `"Informational"`, `"Success"`, `"Redirectional"`, `"ClientError"` or `"ServerError"`, or `undefined` if the code is not an integer between 100 and 599.

### Example

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.getStatusClass(404)); // "ClientError"
console.log(STATUS_CODES.getStatusClass(299)); // "Success"
console.log(STATUS_CODES.getStatusClass(999)); // undefined
```

### 17. Error Code Check

Determines whether the specified status code represents an error (4xx or 5xx). Never throws.

#### Parameters

- `code` (`number`): The code number of the status (e.g., `404`).

#### Returns

- `isError` (`boolean`): Returns `true` if the status code is a client (4xx) or server (5xx) error, otherwise returns `false`, including for unknown codes.

### Example

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.isError(404)); // True
console.log(STATUS_CODES.isError(503)); // True
console.log(STATUS_CODES.isError(200)); // False
console.log(STATUS_CODES.isError(999)); // False
```

### 18. Get Status Reference URL

Returns the URL of the specification that defines the status code, as listed in the [IANA HTTP Status Code Registry](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml): the RFC section on rfc-editor.org. Use it as the `type` of an [RFC 9457 Problem Details](https://www.rfc-editor.org/rfc/rfc9457) response or as a documentation link. Never throws.

#### Parameters

- `code` (`number`): The code number of the status (e.g., `404`).

#### Returns

- `url` (`string`): The specification URL, or the IANA registry URL for codes that are not registered (e.g., non-standard `419` or `999`).

### Example

```javascript
var STATUS_CODES = require("http-response-status-code");
console.log(STATUS_CODES.getStatusReferenceUrl(404)); // "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.5"
console.log(STATUS_CODES.getStatusReferenceUrl(429)); // "https://www.rfc-editor.org/rfc/rfc6585.html"
console.log(STATUS_CODES.getStatusReferenceUrl(999)); // "https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml"
```

## Migrating from 1.x

2.0.0 moves to a **non-throwing API**: asking a question about a status code gives you an answer, not an exception. It also adopts the [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110#section-15) reason phrases.

### Behaviour changes

| Function                                                                            | 1.x                                                         | 2.0.0                                                                                                      |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `isInformational`, `isSuccess`, `isRedirectional`, `isClientError`, `isServerError` | Throws for unknown codes                                    | Returns `false` for anything outside the class, and classifies by range (e.g., `isSuccess(299)` is `true`) |
| `getStatusCode`, `getStatusName`, `getStatusDescription`                            | Throws for unknown input                                    | Returns `undefined`                                                                                        |
| `toResponseInit`                                                                    | Throws for unknown codes; returned an unusable init for 1xx | Still throws for unknown codes; throws `RangeError` for 1xx                                                |

Replace `try`/`catch` with `??`:

```javascript
// 1.x
let name;
try {
  name = getStatusName(code);
} catch {
  name = "UNKNOWN";
}

// 2.0.0
const name = getStatusName(code) ?? "UNKNOWN";
```

In TypeScript, `getStatusCode`, `getStatusName` and `getStatusDescription` now return `T | undefined`. Where you pass the result on, handle `undefined` or use a named constant instead (`toResponseInit(OK)` rather than `toResponseInit(getStatusCode("OK"))`).

### Renamed constants (RFC 9110)

| Code | 1.x name (deprecated)                       | 2.0.0 name                      | 2.0.0 description             |
| ---- | ------------------------------------------- | ------------------------------- | ----------------------------- |
| 203  | `NON_AUTHORITATIVE_INFORMATION` (unchanged) | `NON_AUTHORITATIVE_INFORMATION` | Non-Authoritative Information |
| 302  | `MOVED_TEMPORARILY`                         | `FOUND`                         | Found                         |
| 413  | `REQUEST_TOO_LONG`                          | `CONTENT_TOO_LARGE`             | Content Too Large             |
| 414  | `REQUEST_URI_TOO_LONG`                      | `URI_TOO_LONG`                  | URI Too Long                  |
| 416  | `REQUESTED_RANGE_NOT_SATISFIABLE`           | `RANGE_NOT_SATISFIABLE`         | Range Not Satisfiable         |
| 422  | `UNPROCESSABLE_ENTITY`                      | `UNPROCESSABLE_CONTENT`         | Unprocessable Content         |

The 1.x names still work: they are exported with the same values and marked `@deprecated`, and `getStatusCode` and `toResponseInit` still accept them. They will be removed in 3.0.0. `getStatusName` returns the new name, and `getStatusDescription` returns the new phrase, so update any code that compares against the old strings.

### New

- Default import in ES modules: `import STATUS_CODES from "http-response-status-code"` gives the same object as `import * as STATUS_CODES`. In 1.x this failed in every ESM setup. `require()` is unchanged.
- `isRegisteredStatusCode(code)`: `true` only for codes in the IANA registry.
- Status codes as strings: pass numbers as before (the TypeScript signatures take `number`), but for untyped JavaScript input every lookup and check also accepts an exact three-digit string and treats it as the number, so `getStatusName("404")` is `"NOT_FOUND"` and `isError("404")` is `true`. In 1.x this worked for most functions but not `getStatusClass` and `isError`. Other forms such as `" 404"` or `"404.0"` are not status codes. `isValidStatusCode` keeps its 1.x meaning (codes this library knows, including the unofficial `122`, `419`, `420`).

## Status Codes

| Code | Enum          | Name                            | Description                     |
| ---- | ------------- | ------------------------------- | ------------------------------- |
| 100  | HTTP_CODE_100 | CONTINUE                        | Continue                        |
| 101  | HTTP_CODE_101 | SWITCHING_PROTOCOLS             | Switching Protocols             |
| 102  | HTTP_CODE_102 | PROCESSING                      | Processing                      |
| 103  | HTTP_CODE_103 | EARLY_HINTS                     | Early Hints                     |
| 122  | HTTP_CODE_122 | TOO_LONG                        | Too Long                        |
| 200  | HTTP_CODE_200 | OK                              | OK                              |
| 201  | HTTP_CODE_201 | CREATED                         | Created                         |
| 202  | HTTP_CODE_202 | ACCEPTED                        | Accepted                        |
| 203  | HTTP_CODE_203 | NON_AUTHORITATIVE_INFORMATION   | Non-Authoritative Information   |
| 204  | HTTP_CODE_204 | NO_CONTENT                      | No Content                      |
| 205  | HTTP_CODE_205 | RESET_CONTENT                   | Reset Content                   |
| 206  | HTTP_CODE_206 | PARTIAL_CONTENT                 | Partial Content                 |
| 207  | HTTP_CODE_207 | MULTI_STATUS                    | Multi-Status                    |
| 208  | HTTP_CODE_208 | ALREADY_REPORTED                | Already Reported                |
| 226  | HTTP_CODE_226 | IM_USED                         | IM Used                         |
| 300  | HTTP_CODE_300 | MULTIPLE_CHOICES                | Multiple Choices                |
| 301  | HTTP_CODE_301 | MOVED_PERMANENTLY               | Moved Permanently               |
| 302  | HTTP_CODE_302 | FOUND                           | Found                           |
| 303  | HTTP_CODE_303 | SEE_OTHER                       | See Other                       |
| 304  | HTTP_CODE_304 | NOT_MODIFIED                    | Not Modified                    |
| 305  | HTTP_CODE_305 | USE_PROXY                       | Use Proxy                       |
| 306  | HTTP_CODE_306 | SWITCH_PROXY                    | Switch Proxy                    |
| 307  | HTTP_CODE_307 | TEMPORARY_REDIRECT              | Temporary Redirect              |
| 308  | HTTP_CODE_308 | PERMANENT_REDIRECT              | Permanent Redirect              |
| 400  | HTTP_CODE_400 | BAD_REQUEST                     | Bad Request                     |
| 401  | HTTP_CODE_401 | UNAUTHORIZED                    | Unauthorized                    |
| 402  | HTTP_CODE_402 | PAYMENT_REQUIRED                | Payment Required                |
| 403  | HTTP_CODE_403 | FORBIDDEN                       | Forbidden                       |
| 404  | HTTP_CODE_404 | NOT_FOUND                       | Not Found                       |
| 405  | HTTP_CODE_405 | METHOD_NOT_ALLOWED              | Method Not Allowed              |
| 406  | HTTP_CODE_406 | NOT_ACCEPTABLE                  | Not Acceptable                  |
| 407  | HTTP_CODE_407 | PROXY_AUTHENTICATION_REQUIRED   | Proxy Authentication Required   |
| 408  | HTTP_CODE_408 | REQUEST_TIMEOUT                 | Request Timeout                 |
| 409  | HTTP_CODE_409 | CONFLICT                        | Conflict                        |
| 410  | HTTP_CODE_410 | GONE                            | Gone                            |
| 411  | HTTP_CODE_411 | LENGTH_REQUIRED                 | Length Required                 |
| 412  | HTTP_CODE_412 | PRECONDITION_FAILED             | Precondition Failed             |
| 413  | HTTP_CODE_413 | CONTENT_TOO_LARGE               | Content Too Large               |
| 414  | HTTP_CODE_414 | URI_TOO_LONG                    | URI Too Long                    |
| 415  | HTTP_CODE_415 | UNSUPPORTED_MEDIA_TYPE          | Unsupported Media Type          |
| 416  | HTTP_CODE_416 | RANGE_NOT_SATISFIABLE           | Range Not Satisfiable           |
| 417  | HTTP_CODE_417 | EXPECTATION_FAILED              | Expectation Failed              |
| 418  | HTTP_CODE_418 | IM_A_TEAPOT                     | I'm a teapot                    |
| 419  | HTTP_CODE_419 | INSUFFICIENT_SPACE_ON_RESOURCE  | Insufficient Space on Resource  |
| 420  | HTTP_CODE_420 | METHOD_FAILURE                  | Method Failure                  |
| 421  | HTTP_CODE_421 | MISDIRECTED_REQUEST             | Misdirected Request             |
| 422  | HTTP_CODE_422 | UNPROCESSABLE_CONTENT           | Unprocessable Content           |
| 423  | HTTP_CODE_423 | LOCKED                          | Locked                          |
| 424  | HTTP_CODE_424 | FAILED_DEPENDENCY               | Failed Dependency               |
| 425  | HTTP_CODE_425 | TOO_EARLY                       | Too Early                       |
| 426  | HTTP_CODE_426 | UPGRADE_REQUIRED                | Upgrade Required                |
| 428  | HTTP_CODE_428 | PRECONDITION_REQUIRED           | Precondition Required           |
| 429  | HTTP_CODE_429 | TOO_MANY_REQUESTS               | Too Many Requests               |
| 431  | HTTP_CODE_431 | REQUEST_HEADER_FIELDS_TOO_LARGE | Request Header Fields Too Large |
| 451  | HTTP_CODE_451 | UNAVAILABLE_FOR_LEGAL_REASONS   | Unavailable For Legal Reasons   |
| 500  | HTTP_CODE_500 | INTERNAL_SERVER_ERROR           | Internal Server Error           |
| 501  | HTTP_CODE_501 | NOT_IMPLEMENTED                 | Not Implemented                 |
| 502  | HTTP_CODE_502 | BAD_GATEWAY                     | Bad Gateway                     |
| 503  | HTTP_CODE_503 | SERVICE_UNAVAILABLE             | Service Unavailable             |
| 504  | HTTP_CODE_504 | GATEWAY_TIMEOUT                 | Gateway Timeout                 |
| 505  | HTTP_CODE_505 | HTTP_VERSION_NOT_SUPPORTED      | HTTP Version Not Supported      |
| 506  | HTTP_CODE_506 | VARIANT_ALSO_NEGOTIATES         | Variant Also Negotiates         |
| 507  | HTTP_CODE_507 | INSUFFICIENT_STORAGE            | Insufficient Storage            |
| 508  | HTTP_CODE_508 | LOOP_DETECTED                   | Loop Detected                   |
| 510  | HTTP_CODE_510 | NOT_EXTENDED                    | Not Extended                    |
| 511  | HTTP_CODE_511 | NETWORK_AUTHENTICATION_REQUIRED | Network Authentication Required |

## People

The original author of the project is [Himanshu Bansal][skillnter]

## Sponsorship & Support

`http-response-status-code` is free and open source. If it saves you time, here is how you can support its development.

### For companies

- **Sponsor the project:** [GitHub Sponsors](https://github.com/sponsors/Skillnter). Company sponsors get their logo in this README.
- **Enterprise support:** available as part of the [Tidelift Subscription](https://tidelift.com/subscription/pkg/npm-http-response-status-code?utm_source=npm-http-response-status-code&utm_medium=referral&utm_campaign=enterprise). Tidelift gives you commercial support and maintenance for the open-source dependencies you use, and pays the maintainers of the exact packages you depend on.

### For individuals

- [GitHub Sponsors](https://github.com/sponsors/Skillnter)
- [Buy Me A Coffee](https://www.buymeacoffee.com/skillnter)
- [PayPal](https://www.paypal.me/skillnte)
- [Patreon](https://www.patreon.com/skillnter)
- [Open Collective](https://opencollective.com/skillnter)

You can also use the following:

![BTC: bc1p22h4nsad5d8ketyhuvf0vyva6unttxwzzqvkty5r839as0mlclgs72d3mf](https://img.shields.io/badge/BTC-bc1p22h4nsad5d8ketyhuvf0vyva6unttxwzzqvkty5r839as0mlclgs72d3mf-brightgreen)

![ETH: 0x1D59a291391a3CE17C63D5dC50F258Dc0Ab62889](https://img.shields.io/badge/ETH-0x1D59a291391a3CE17C63D5dC50F258Dc0Ab62889-brightgreen)

![BNB: 0x1D59a291391a3CE17C63D5dC50F258Dc0Ab62889](https://img.shields.io/badge/BNB-0x1D59a291391a3CE17C63D5dC50F258Dc0Ab62889-brightgreen)

## License

`http-response-status-code` project is open-sourced software licensed under the [MIT license](LICENSE) by [Himanshu Bansal][skillnter].

[skillnter]: https://github.com/Skillnter/
[runkit]: https://runkit.com/skillnter/http-response-status-code/
[getStatusCode]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL5
[getStatusName]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL11
[getStatusDescription]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL17
[isInformational]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL22
[getInformationalCodes]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL33
[isSuccess]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL36
[getSuccessCodes]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL43
[isRedirectional]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL48
[getRedirectionalCodes]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL59
[isClientError]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL65
[getClientErrorCodes]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL76
[isServerError]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL82
[getServerErrorCodes]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL93
[isValidStatusCode]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL98
[toResponseInit]: https://stackblitz.com/edit/http-response-status-code?file=index.js%3AL104
