import { describe, expect, test } from "bun:test"
import { parseAndConvertSiUnit, parseSiUnit } from "../index"

describe("IEC 60062 RKM notation", () => {
  test("parseAndConvertSiUnit parses resistor RKM values", () => {
    expect(parseAndConvertSiUnit("4k7", "Ω")).toEqual({
      parsedUnit: null,
      unitOfValue: "Ω",
      value: 4700,
    })
    expect(parseAndConvertSiUnit("4K7", "Ω")).toEqual({
      parsedUnit: null,
      unitOfValue: "Ω",
      value: 4700,
    })
    expect(parseAndConvertSiUnit("4k7")).toEqual({
      parsedUnit: null,
      unitOfValue: null,
      value: 4700,
    })
    expect(parseAndConvertSiUnit("10k5", "Ω").value).toBe(10500)
    expect(parseAndConvertSiUnit("2M2", "Ω").value).toBe(2_200_000)
    expect(parseAndConvertSiUnit("1R5", "Ω")).toEqual({
      parsedUnit: "Ω",
      unitOfValue: "Ω",
      value: 1.5,
    })
    expect(parseAndConvertSiUnit("0R47", "Ω").value).toBe(0.47)
    expect(parseAndConvertSiUnit("R47", "Ω").value).toBe(0.47)
    expect(parseAndConvertSiUnit("1m5", "Ω").value).toBeCloseTo(0.0015)
    expect(parseAndConvertSiUnit("4k7Ω")).toEqual({
      parsedUnit: "kΩ",
      unitOfValue: "Ω",
      value: 4700,
    })
  })

  test("parseAndConvertSiUnit parses capacitor and inductor RKM values", () => {
    expect(parseAndConvertSiUnit("2u2", "F").value).toBeCloseTo(2.2e-6)
    expect(parseAndConvertSiUnit("2µ2", "F").value).toBeCloseTo(2.2e-6)
    expect(parseAndConvertSiUnit("4n7", "F").value).toBeCloseTo(4.7e-9)
    expect(parseAndConvertSiUnit("3p3", "F").value).toBeCloseTo(3.3e-12)
    expect(parseAndConvertSiUnit("2u2F")).toEqual({
      parsedUnit: "uF",
      unitOfValue: "F",
      value: 2.2e-6,
    })
    expect(parseAndConvertSiUnit("4u7", "H").value).toBeCloseTo(4.7e-6)
    expect(parseAndConvertSiUnit("1m5", "H").value).toBeCloseTo(0.0015)
  })

  test("parseSiUnit parses RKM notation without breaking scientific notation", () => {
    expect(parseSiUnit("4k7")).toBe(4700)
    expect(parseSiUnit("2u2")).toBeCloseTo(2.2e-6)
    expect(parseSiUnit("1R5")).toBe(1.5)
    expect(parseSiUnit("R47")).toBe(0.47)
    expect(parseSiUnit("-4k7")).toBe(-4700)
    expect(parseSiUnit("1e3m")).toBe(1)
    expect(parseSiUnit("10mA")).toBeNaN()
    expect(parseSiUnit("abc")).toBeNaN()
  })
})
