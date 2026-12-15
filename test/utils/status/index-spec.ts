var assert = require("assert");
import * as STATUS_CODES from "../../../src/utils";
describe("*** Status ***", function () {
  describe("** getStatusCode **", function () {
    it("Should return code for valid status name", function () {
      var result = STATUS_CODES.getStatusCode("OK");
      assert.equal(result, 200);
    });
    it("Should return undefined instead of throwing for non valid code", function () {
      assert.strictEqual(STATUS_CODES.getStatusCode("ASA"), undefined);
      assert.strictEqual(STATUS_CODES.getStatusCode(null as any), undefined);
      assert.strictEqual(
        STATUS_CODES.getStatusCode("toString" as any),
        undefined,
      );
    });
  });
  describe("** getStatusName **", function () {
    it("Should return name for valid status code", function () {
      var result = STATUS_CODES.getStatusName(200);
      assert.equal(result, "OK");
    });
    it("Should return undefined instead of throwing for non valid code", function () {
      assert.strictEqual(STATUS_CODES.getStatusName(999), undefined);
      assert.strictEqual(STATUS_CODES.getStatusName(null as any), undefined);
      assert.strictEqual(
        STATUS_CODES.getStatusName("toString" as any),
        undefined,
      );
    });
  });
  describe("** getStatusDescription **", function () {
    it("Should return description for valid status code", function () {
      var result = STATUS_CODES.getStatusDescription(200);
      assert.equal(result, "OK");
    });
    it("Should return undefined instead of throwing for non valid code", function () {
      assert.strictEqual(STATUS_CODES.getStatusDescription(999), undefined);
      assert.strictEqual(
        STATUS_CODES.getStatusDescription(null as any),
        undefined,
      );
      assert.strictEqual(
        STATUS_CODES.getStatusDescription("toString" as any),
        undefined,
      );
    });
  });
  describe("** getStatusClass **", function () {
    it("Should return the class for each registered class", function () {
      assert.equal(STATUS_CODES.getStatusClass(100), "Informational");
      assert.equal(STATUS_CODES.getStatusClass(200), "Success");
      assert.equal(STATUS_CODES.getStatusClass(301), "Redirectional");
      assert.equal(STATUS_CODES.getStatusClass(404), "ClientError");
      assert.equal(STATUS_CODES.getStatusClass(503), "ServerError");
    });
    it("Should classify by range at the class boundaries", function () {
      assert.equal(STATUS_CODES.getStatusClass(199), "Informational");
      assert.equal(STATUS_CODES.getStatusClass(299), "Success");
      assert.equal(STATUS_CODES.getStatusClass(599), "ServerError");
    });
    it("Should return undefined for out-of-range or non-integer codes", function () {
      for (const code of [0, 99, 600, 999, -200, 200.5, NaN, Infinity]) {
        assert.strictEqual(STATUS_CODES.getStatusClass(code), undefined);
      }
    });
    it("Should return undefined instead of throwing for non-number input", function () {
      assert.strictEqual(STATUS_CODES.getStatusClass(" 404" as any), undefined);
      assert.strictEqual(STATUS_CODES.getStatusClass(null as any), undefined);
      assert.strictEqual(
        STATUS_CODES.getStatusClass(undefined as any),
        undefined,
      );
    });
  });
  describe("** getStatusReferenceUrl **", function () {
    it("Should return the RFC section the IANA registry lists for the code", function () {
      assert.equal(
        STATUS_CODES.getStatusReferenceUrl(404),
        "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.5",
      );
      assert.equal(
        STATUS_CODES.getStatusReferenceUrl(500),
        "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.6.1",
      );
    });
    it("Should return the whole RFC when the registry names no section", function () {
      assert.equal(
        STATUS_CODES.getStatusReferenceUrl(429),
        "https://www.rfc-editor.org/rfc/rfc6585.html",
      );
    });
    it("Should return the IANA registry for unregistered codes instead of throwing", function () {
      const registry =
        "https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml";
      for (const code of [
        122,
        419,
        420,
        299,
        999,
        NaN,
        " 404" as any,
        undefined as any,
      ]) {
        assert.strictEqual(STATUS_CODES.getStatusReferenceUrl(code), registry);
      }
    });
    it("Should give every registered code except non-standard ones a specification", function () {
      const all = [
        ...STATUS_CODES.getInformationalCodes(),
        ...STATUS_CODES.getSuccessCodes(),
        ...STATUS_CODES.getRedirectionalCodes(),
        ...STATUS_CODES.getClientErrorCodes(),
        ...STATUS_CODES.getServerErrorCodes(),
      ];
      const withoutSpec = all.filter(
        (code) =>
          STATUS_CODES.getStatusReferenceUrl(code).indexOf("rfc-editor.org") ===
          -1,
      );
      assert.deepEqual(withoutSpec, [122, 419, 420]);
    });
  });
});
