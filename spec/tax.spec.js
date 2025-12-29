const calculateTax = require("../app");

describe("Tax Calculator Tests", () => {

  it("spec 1: income above 5L", () => {
    expect(calculateTax(600000)).toBeGreaterThan(0);
  });

  it("spec 2: income below 5L", () => {
    expect(calculateTax(300000)).toBe(0);
  });

  it("spec 3: income exactly 5L", () => {
    expect(calculateTax(500000)).toBe(0);
  });

  it("spec 4: high income", () => {
    expect(calculateTax(1000000)).toBeGreaterThan(0);
  });

  it("spec 5: numeric input", () => {
    expect(typeof calculateTax(700000)).toBe("number");
  });

  it("spec 6: zero income", () => {
    expect(calculateTax(0)).toBe(0);
  });

  it("spec 7: positive result check", () => {
    expect(calculateTax(800000)).not.toBeNull();
  });

});
