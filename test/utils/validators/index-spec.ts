var assert = require("assert");
import * as STATUS_CODES from "../../../src/utils";
import { CODES } from "../../../src/constants";
describe("*** Validators ***", function () {
  describe("** isInformational **", function () {
    it("Should return true for 1xx code", function () {
      var result = STATUS_CODES.isInformational(100);
      assert.equal(result, true);
    });
    it("Should return false for non 1xx code", function () {
      var result = STATUS_CODES.isInformational(200);
      assert.equal(result, false);
    });
    it("Should return false instead of throwing for non valid code", function () {
      assert.equal(STATUS_CODES.isInformational(999), false);
      assert.equal(STATUS_CODES.isInformational(" 404" as any), false);
    });
  });
  describe("** isSuccess **", function () {
    it("Should return true for 2xx code", function () {
      var result = STATUS_CODES.isSuccess(200);
      assert.equal(result, true);
    });
    it("Should return false for non 2xx code", function () {
      var result = STATUS_CODES.isSuccess(300);
      assert.equal(result, false);
    });
    it("Should return false instead of throwing for non valid code", function () {
      assert.equal(STATUS_CODES.isSuccess(999), false);
      assert.equal(STATUS_CODES.isSuccess(" 404" as any), false);
    });
  });
  describe("** isRedirectional **", function () {
    it("Should return true for 3xx code", function () {
      var result = STATUS_CODES.isRedirectional(300);
      assert.equal(result, true);
    });
    it("Should return false for non 3xx code", function () {
      var result = STATUS_CODES.isRedirectional(400);
      assert.equal(result, false);
    });
    it("Should return false instead of throwing for non valid code", function () {
      assert.equal(STATUS_CODES.isRedirectional(999), false);
      assert.equal(STATUS_CODES.isRedirectional(" 404" as any), false);
    });
  });
  describe("** isClientError **", function () {
    it("Should return true for 4xx code", function () {
      var result = STATUS_CODES.isClientError(400);
      assert.equal(result, true);
    });
    it("Should return false for non 4xx code", function () {
      var result = STATUS_CODES.isClientError(500);
      assert.equal(result, false);
    });
    it("Should return false instead of throwing for non valid code", function () {
      assert.equal(STATUS_CODES.isClientError(999), false);
      assert.equal(STATUS_CODES.isClientError(" 404" as any), false);
    });
  });
  describe("** isServerError **", function () {
    it("Should return true for 5xx code", function () {
      var result = STATUS_CODES.isServerError(500);
      assert.equal(result, true);
    });
    it("Should return false for non 5xx code", function () {
      var result = STATUS_CODES.isServerError(100);
      assert.equal(result, false);
    });
    it("Should return false instead of throwing for non valid code", function () {
      assert.equal(STATUS_CODES.isServerError(999), false);
      assert.equal(STATUS_CODES.isServerError(" 404" as any), false);
    });
  });
  describe("** isValidStatusCode **", function () {
    it("Should return true for (1xx, 2xx, 3xx, 4xx, 5xx) code", function () {
      var result = STATUS_CODES.isValidStatusCode(500);
      assert.equal(result, true);
    });
    it("Should return false for non (1xx, 2xx, 3xx, 4xx, 5xx) code", function () {
      var result = STATUS_CODES.isValidStatusCode(99);
      assert.equal(result, false);
    });
  });
  describe("** isError **", function () {
    it("Should return true for 4xx and 5xx codes", function () {
      assert.equal(STATUS_CODES.isError(400), true);
      assert.equal(STATUS_CODES.isError(404), true);
      assert.equal(STATUS_CODES.isError(500), true);
      assert.equal(STATUS_CODES.isError(599), true);
    });
    it("Should return false for 1xx, 2xx and 3xx codes", function () {
      assert.equal(STATUS_CODES.isError(100), false);
      assert.equal(STATUS_CODES.isError(200), false);
      assert.equal(STATUS_CODES.isError(304), false);
    });
    it("Should return false instead of throwing for unknown codes", function () {
      for (const code of [0, 99, 600, 999, 404.5, NaN]) {
        assert.equal(STATUS_CODES.isError(code), false);
      }
      assert.equal(STATUS_CODES.isError(" 404" as any), false);
    });
  });
  describe("** isValidStatusCode type guard **", function () {
    it("Should narrow the code to a known status code", function () {
      const code: number = 404;
      if (STATUS_CODES.isValidStatusCode(code)) {
        const known: CODES = code;
        assert.equal(known, CODES.HTTP_CODE_404);
      } else {
        assert.fail("404 should be a valid status code");
      }
    });
  });
  describe("** range-based class checks **", function () {
    it("Should classify codes the library does not list by their range", function () {
      assert.equal(STATUS_CODES.isSuccess(299), true);
      assert.equal(STATUS_CODES.isClientError(499), true);
      assert.equal(STATUS_CODES.isServerError(599), true);
      assert.equal(STATUS_CODES.isRedirectional(399), true);
      assert.equal(STATUS_CODES.isInformational(199), true);
    });
    it("Should return false outside 100-599", function () {
      for (const code of [0, 99, 600, 999, NaN]) {
        assert.equal(STATUS_CODES.isInformational(code), false);
        assert.equal(STATUS_CODES.isServerError(code), false);
      }
    });
  });
  describe("** isValidStatusCode vs isRegisteredStatusCode **", function () {
    it("Should accept codes the library knows, including unofficial ones", function () {
      for (const code of [200, 404, 122, 419, 420]) {
        assert.equal(STATUS_CODES.isValidStatusCode(code), true);
      }
      for (const code of [0, 299, 999, " 404" as any]) {
        assert.equal(STATUS_CODES.isValidStatusCode(code), false);
      }
    });
    it("Should accept only IANA-registered codes", function () {
      for (const code of [100, 200, 404, 418, 422, 500]) {
        assert.equal(STATUS_CODES.isRegisteredStatusCode(code), true);
      }
      for (const code of [122, 419, 420, 299, 999, " 404" as any]) {
        assert.equal(STATUS_CODES.isRegisteredStatusCode(code), false);
      }
    });
  });
  describe("** numeric strings (as in 1.x) **", function () {
    it("Should treat an exact three-digit string as the number", function () {
      assert.equal(STATUS_CODES.isClientError("404" as any), true);
      assert.equal(STATUS_CODES.isServerError("503" as any), true);
      assert.equal(STATUS_CODES.isSuccess("299" as any), true);
      assert.equal(STATUS_CODES.isError("404" as any), true);
      assert.equal(STATUS_CODES.isValidStatusCode("419" as any), true);
      assert.equal(STATUS_CODES.isRegisteredStatusCode("404" as any), true);
      assert.equal(STATUS_CODES.isRegisteredStatusCode("419" as any), false);
      assert.equal(STATUS_CODES.getStatusName("404" as any), "NOT_FOUND");
      assert.equal(
        STATUS_CODES.getStatusDescription("422" as any),
        "Unprocessable Content",
      );
      assert.equal(STATUS_CODES.getStatusClass("404" as any), "ClientError");
      assert.equal(
        STATUS_CODES.getStatusReferenceUrl("404" as any),
        STATUS_CODES.getStatusReferenceUrl(404),
      );
    });
    it("Should reject any other string or number form", function () {
      for (const input of [
        " 404",
        "404 ",
        "404.0",
        "0x194",
        "4e2",
        "+404",
        "0404",
        "",
        "abc",
        404.5,
        NaN,
      ]) {
        assert.equal(
          STATUS_CODES.isClientError(input as any),
          false,
          String(input),
        );
        assert.equal(
          STATUS_CODES.isValidStatusCode(input as any),
          false,
          String(input),
        );
        assert.strictEqual(
          STATUS_CODES.getStatusName(input as any),
          undefined,
          String(input),
        );
        assert.strictEqual(
          STATUS_CODES.getStatusClass(input as any),
          undefined,
          String(input),
        );
      }
    });
  });
});
