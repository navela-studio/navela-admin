import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  cnpjFromBase,
  cpfFromBase,
  formatDigitableLine,
  isValidCnpj,
  isValidCpf,
  isValidPhoneBr,
  maskCep,
  maskCnpj,
  maskCpf,
  maskPhoneBr,
} from "./documents.ts";
import { centsFromDigits } from "./currency.ts";

describe("cpf", () => {
  it("accepts a known valid CPF", () => {
    assert.equal(cpfFromBase("529982247"), "52998224725");
    assert.equal(isValidCpf("529.982.247-25"), true);
  });

  it("rejects repeated digits and bad check digits", () => {
    assert.equal(isValidCpf("111.111.111-11"), false);
    assert.equal(isValidCpf("529.982.247-26"), false);
    assert.equal(isValidCpf("123"), false);
  });

  it("masks while typing", () => {
    assert.equal(maskCpf("52998224725"), "529.982.247-25");
    assert.equal(maskCpf("5299"), "529.9");
  });
});

describe("cnpj", () => {
  it("round-trips a generated CNPJ", () => {
    const cnpj = cnpjFromBase("112223330001");
    assert.equal(cnpj.length, 14);
    assert.equal(isValidCnpj(maskCnpj(cnpj)), true);
  });

  it("rejects repeated digits", () => {
    assert.equal(isValidCnpj("00.000.000/0000-00"), false);
  });
});

describe("phone and cep", () => {
  it("masks and validates a mobile phone", () => {
    assert.equal(maskPhoneBr("11987654321"), "(11) 98765-4321");
    assert.equal(isValidPhoneBr("11987654321"), true);
    assert.equal(isValidPhoneBr("1133334444"), true);
    assert.equal(isValidPhoneBr("1183334444"), false);
  });

  it("masks a CEP", () => {
    assert.equal(maskCep("01310100"), "01310-100");
  });
});

describe("money and boleto line", () => {
  it("reads typed digits as cents", () => {
    assert.equal(centsFromDigits("1.234,56"), 123456);
    assert.equal(centsFromDigits(""), 0);
  });

  it("groups a digitable line", () => {
    const line = formatDigitableLine("34191790010104351004791020150008197880000048900");
    assert.match(line, /^\d{5}\.\d{5} \d{5}\.\d{6} \d{5}\.\d{6} \d \d{14}$/);
  });
});
