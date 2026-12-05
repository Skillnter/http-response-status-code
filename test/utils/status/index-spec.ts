var assert = require("assert");
import * as STATUS_CODES from "../../../src/utils";
describe("*** Status ***", function () {
    describe("** getStatusCode **", function () {
        it("Should return code for valid status name", function () {
            var result = STATUS_CODES.getStatusCode("OK");
            assert.equal(result, 200);
        });
        it("Should throw error for non valid code", function () {
            assert.throws(() => {
                STATUS_CODES.getStatusCode("ASA");
            }, Error);
        });
    });
    describe("** getStatusName **", function () {
        it("Should return name for valid status code", function () {
            var result = STATUS_CODES.getStatusName(200);
            assert.equal(result, "OK");
        });
        it("Should throw error for non valid code", function () {
            assert.throws(() => {
                STATUS_CODES.getStatusName(999);
            }, Error);
        });
    });
    describe("** getStatusDescription **", function () {
        it("Should return description for valid status code", function () {
            var result = STATUS_CODES.getStatusDescription(200);
            assert.equal(result, "OK");
        });
        it("Should throw error for non valid code", function () {
            assert.throws(() => {
                STATUS_CODES.getStatusDescription(999);
            }, Error);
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
            assert.strictEqual(STATUS_CODES.getStatusClass("404" as any), undefined);
            assert.strictEqual(STATUS_CODES.getStatusClass(null as any), undefined);
            assert.strictEqual(STATUS_CODES.getStatusClass(undefined as any), undefined);
        });
    });
});
