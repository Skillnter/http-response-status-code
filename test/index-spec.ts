var assert = require("assert");
import { HTTP_STATUS_CODES, DEPRECATED_STATUS_NAMES } from "../src/constants";
import * as STATUS_CODES from "../src/index";
describe("status_code", function () {
  it("Should print status code", function () {
    var result = STATUS_CODES.OK;
    assert.equal(result, 200);
  });
  it("Should print status message", function () {
    var result = STATUS_CODES.getStatusDescription(200);
    assert.equal(result, "OK");
  });
  it("Should print status name", function () {
    var result = STATUS_CODES.getStatusName(200);
    assert.equal(result, "OK");
  });
  it("Should print status code from status name", function () {
    var result = STATUS_CODES.getStatusCode("OK");
    assert.equal(result, 200);
  });
  it("Should print status code from code variable", function () {
    var result = STATUS_CODES.CODES.HTTP_CODE_200;
    assert.equal(result, 200);
  });
  it("Should return undefined when any of the SKIP_LIST element is passed", function () {
    const SKIP_LIST = [
      "CODES",
      "getStatusCode",
      "getStatusName",
      "getStatusDescription",
      "toResponseInit",
      "isInformational",
      "isSuccess",
      "isRedirectional",
      "isClientError",
      "isServerError",
    ];
    for (let key of SKIP_LIST) {
      assert.strictEqual(STATUS_CODES.getStatusCode(key), undefined);
    }
  });
  it("Should return undefined when getStatusDescription get wrong code", function () {
    assert.strictEqual(STATUS_CODES.getStatusDescription(0), undefined);
  });
  it("Should return undefined when getStatusName get wrong code", function () {
    assert.strictEqual(STATUS_CODES.getStatusName(0), undefined);
  });
  it("Should return undefined when getStatusCode get wrong name", function () {
    assert.strictEqual(STATUS_CODES.getStatusCode("NOT OK"), undefined);
  });
  it("Should return undefined when getStatusCode get name as CODES", function () {
    assert.strictEqual(STATUS_CODES.getStatusCode("CODES"), undefined);
  });
  it("Should print true when isInformational get code as 100", function () {
    var result = STATUS_CODES.isInformational(100);
    assert.equal(result, true);
  });
  it("Should print false when isInformational get code as 200", function () {
    var result = STATUS_CODES.isInformational(200);
    assert.equal(result, false);
  });
  it("Should print false when isInformational get code as 999", function () {
    assert.equal(STATUS_CODES.isInformational(999), false);
  });
  it("Should print true when isSuccess get code as 200", function () {
    var result = STATUS_CODES.isSuccess(200);
    assert.equal(result, true);
  });
  it("Should print false when isSuccess get code as 300", function () {
    var result = STATUS_CODES.isSuccess(300);
    assert.equal(result, false);
  });
  it("Should print false when isSuccess get code as 999", function () {
    assert.equal(STATUS_CODES.isSuccess(999), false);
  });
  it("Should print true when isRedirectional get code as 300", function () {
    var result = STATUS_CODES.isRedirectional(300);
    assert.equal(result, true);
  });
  it("Should print false when isRedirectional get code as 400", function () {
    var result = STATUS_CODES.isRedirectional(400);
    assert.equal(result, false);
  });
  it("Should print false when isRedirectional get code as 999", function () {
    assert.equal(STATUS_CODES.isRedirectional(999), false);
  });
  it("Should print true when isClientError get code as 400", function () {
    var result = STATUS_CODES.isClientError(400);
    assert.equal(result, true);
  });
  it("Should print false when isClientError get code as 500", function () {
    var result = STATUS_CODES.isClientError(500);
    assert.equal(result, false);
  });
  it("Should print false when isClientError get code as 999", function () {
    assert.equal(STATUS_CODES.isClientError(999), false);
  });
  it("Should print true when isServerError get code as 500", function () {
    var result = STATUS_CODES.isServerError(500);
    assert.equal(result, true);
  });
  it("Should print false when isServerError get code as 200", function () {
    var result = STATUS_CODES.isServerError(200);
    assert.equal(result, false);
  });
  it("Should print false when isServerError get code as 999", function () {
    assert.equal(STATUS_CODES.isServerError(999), false);
  });
  it("Should return informational status list", function () {
    const INFORMATIONAL_CODES = [100, 101, 102, 103, 122];
    var result = STATUS_CODES.getInformationalCodes();
    assert.equal(JSON.stringify(result), JSON.stringify(INFORMATIONAL_CODES));
  });
  it("Should return success status list", function () {
    const SUCCESS_CODES = [200, 201, 202, 203, 204, 205, 206, 207, 208, 226];
    var result = STATUS_CODES.getSuccessCodes();
    assert.equal(JSON.stringify(result), JSON.stringify(SUCCESS_CODES));
  });
  it("Should return redirectional status list", function () {
    const REDIRECTIONAL_CODES = [300, 301, 302, 303, 304, 305, 306, 307, 308];
    var result = STATUS_CODES.getRedirectionalCodes();
    assert.equal(JSON.stringify(result), JSON.stringify(REDIRECTIONAL_CODES));
  });
  it("Should return client side error status list", function () {
    const CLIENT_ERROR_CODES = [
      400, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414,
      415, 416, 417, 418, 419, 420, 421, 422, 423, 424, 425, 426, 428, 429, 431,
      451,
    ];
    var result = STATUS_CODES.getClientErrorCodes();
    assert.equal(JSON.stringify(result), JSON.stringify(CLIENT_ERROR_CODES));
  });
  it("Should return server client error status list", function () {
    const SERVER_ERROR_CODES = [
      500, 501, 502, 503, 504, 505, 506, 507, 508, 510, 511,
    ];
    var result = STATUS_CODES.getServerErrorCodes();
    assert.equal(JSON.stringify(result), JSON.stringify(SERVER_ERROR_CODES));
  });
  it("Should print false when isValidStatusCode get code as 999", function () {
    var result = STATUS_CODES.isValidStatusCode(999);
    assert.equal(result, false);
  });
  it("Should print true when isValidStatusCode get code as 200", function () {
    var result = STATUS_CODES.isValidStatusCode(200);
    assert.equal(result, true);
  });
  it("Should return ResponseInit compatible object via toResponseInit", function () {
    var result = STATUS_CODES.toResponseInit(STATUS_CODES.OK);
    assert.deepStrictEqual(result, {
      status: 200,
      statusText: "OK",
    });
  });
  it("Should return ResponseInit compatible object with merged init via toResponseInit", function () {
    var result = STATUS_CODES.toResponseInit(STATUS_CODES.OK, {
      headers: { "Content-Type": "application/json" },
    });
    assert.deepStrictEqual(result, {
      headers: { "Content-Type": "application/json" },
      status: 200,
      statusText: "OK",
    });
  });
  it("Should have all status code names as exported members", function () {
    for (let [name] of Object.entries(HTTP_STATUS_CODES)) {
      expect((STATUS_CODES as Record<string, any>)[name]).toBeDefined();
    }
  });
  it("Should expose getStatusReferenceUrl from the package root", function () {
    assert.equal(
      STATUS_CODES.getStatusReferenceUrl(STATUS_CODES.NOT_FOUND),
      "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.5",
    );
  });
  it("Should expose getStatusClass and isError from the package root", function () {
    assert.equal(
      STATUS_CODES.getStatusClass(STATUS_CODES.NOT_FOUND),
      "ClientError",
    );
    assert.equal(STATUS_CODES.getStatusClass(999), undefined);
    assert.equal(
      STATUS_CODES.isError(STATUS_CODES.INTERNAL_SERVER_ERROR),
      true,
    );
    assert.equal(STATUS_CODES.isError(STATUS_CODES.OK), false);
  });
  describe("2.0.0 RFC 9110 names", function () {
    const RENAMES: Array<[string, string, number, string]> = [
      ["MOVED_TEMPORARILY", "FOUND", 302, "Found"],
      ["REQUEST_TOO_LONG", "CONTENT_TOO_LARGE", 413, "Content Too Large"],
      ["REQUEST_URI_TOO_LONG", "URI_TOO_LONG", 414, "URI Too Long"],
      [
        "REQUESTED_RANGE_NOT_SATISFIABLE",
        "RANGE_NOT_SATISFIABLE",
        416,
        "Range Not Satisfiable",
      ],
      [
        "UNPROCESSABLE_ENTITY",
        "UNPROCESSABLE_CONTENT",
        422,
        "Unprocessable Content",
      ],
    ];
    it("Should export the RFC 9110 names", function () {
      for (const [, name, code] of RENAMES) {
        assert.equal((STATUS_CODES as Record<string, any>)[name], code);
      }
    });
    it("Should keep the 1.x names as deprecated aliases with the same value", function () {
      for (const [oldName, , code] of RENAMES) {
        assert.equal((STATUS_CODES as Record<string, any>)[oldName], code);
      }
    });
    it("Should return the RFC 9110 name and phrase", function () {
      for (const [, name, code, phrase] of RENAMES) {
        assert.equal(STATUS_CODES.getStatusName(code), name);
        assert.equal(STATUS_CODES.getStatusDescription(code), phrase);
      }
      assert.equal(
        STATUS_CODES.getStatusDescription(203),
        "Non-Authoritative Information",
      );
    });
    it("Should resolve both old and new names in getStatusCode", function () {
      for (const [oldName, name, code] of RENAMES) {
        assert.equal(STATUS_CODES.getStatusCode(name), code);
        assert.equal(STATUS_CODES.getStatusCode(oldName), code);
      }
    });
    it("Should resolve both old and new names in toResponseInit", function () {
      for (const [oldName, name, code, phrase] of RENAMES) {
        assert.deepEqual(STATUS_CODES.toResponseInit(name), {
          status: code,
          statusText: phrase,
        });
        assert.deepEqual(STATUS_CODES.toResponseInit(oldName), {
          status: code,
          statusText: phrase,
        });
      }
    });
    it("Should list the deprecated names", function () {
      assert.deepEqual(
        Object.keys(DEPRECATED_STATUS_NAMES).sort(),
        RENAMES.map(([oldName]) => oldName).sort(),
      );
    });
  });
});
