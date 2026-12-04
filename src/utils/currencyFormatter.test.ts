import { describe, expect, it } from "vitest";
import currencyFormatter, { CurrencySymbols } from "./currencyFormatter";

describe("currencyFormatter", () => {
  it("formats with the dollar symbol when specified", () => {
    expect(currencyFormatter(1500, CurrencySymbols.dollar)).toBe("$1,500");
  });

  it("defaults to euro when no symbol is passed", () => {
    expect(currencyFormatter(1500)).toBe("€1,500");
  });

  it("returns null for null or undefined", () => {
    expect(currencyFormatter(null)).toBeNull();
    expect(currencyFormatter(undefined)).toBeNull();
  });
});
