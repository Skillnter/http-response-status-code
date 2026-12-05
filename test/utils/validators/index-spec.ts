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
        it("Should throw error for non valid code", function () {
            assert.throws(() => {
                STATUS_CODES.isInformational(999);
            }, Error);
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
        it("Should throw error for non valid code", function () {
            assert.throws(() => {
                STATUS_CODES.isSuccess(999);
            }, Error);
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
        it("Should throw error for non valid code", function () {
            assert.throws(() => {
                STATUS_CODES.isRedirectional(999);
            }, Error);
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
        it("Should throw error for non valid code", function () {
            assert.throws(() => {
                STATUS_CODES.isClientError(999);
            }, Error);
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
        it("Should throw error for non valid code", function () {
            assert.throws(() => {
                STATUS_CODES.isServerError(999);
            }, Error);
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
            assert.equal(STATUS_CODES.isError("404" as any), false);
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
});
