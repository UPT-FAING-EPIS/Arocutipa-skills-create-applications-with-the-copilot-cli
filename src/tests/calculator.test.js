const {
  add,
  subtract,
  multiply,
  divide,
  calculate,
  run,
} = require("../calculator");

describe("basic arithmetic operations", () => {
  test("adds numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  test("subtracts numbers", () => {
    expect(subtract(10, 4)).toBe(6);
  });

  test("multiplies numbers", () => {
    expect(multiply(45, 2)).toBe(90);
  });

  test("divides numbers", () => {
    expect(divide(20, 5)).toBe(4);
  });
});

describe("calculate", () => {
  test("matches examples from the image", () => {
    expect(calculate(2, "+", 3)).toBe(5);
    expect(calculate(10, "-", 4)).toBe(6);
    expect(calculate(45, "*", 2)).toBe(90);
    expect(calculate(20, "/", 5)).toBe(4);
  });

  test("throws for unsupported operators", () => {
    expect(() => calculate(1, "%", 2)).toThrow(
      'Unsupported operator "%". Use one of: +, -, *, /',
    );
  });

  test("throws for division by zero", () => {
    expect(() => calculate(20, "/", 0)).toThrow("Division by zero is not allowed.");
  });
});

describe("run (CLI entrypoint)", () => {
  let logSpy;
  let errorSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
    errorSpy.mockRestore();
  });

  test("prints result and returns 0 on valid input", () => {
    const exitCode = run(["2", "+", "3"]);

    expect(exitCode).toBe(0);
    expect(logSpy).toHaveBeenCalledWith(5);
    expect(errorSpy).not.toHaveBeenCalled();
  });

  test("returns 1 when arguments are missing", () => {
    const exitCode = run(["2", "+"]);

    expect(exitCode).toBe(1);
    expect(logSpy).toHaveBeenCalledWith(
      "Usage: node src/calculator.js <number1> <operator> <number2>",
    );
  });

  test("returns 1 for invalid operand input", () => {
    const exitCode = run(["abc", "+", "3"]);

    expect(exitCode).toBe(1);
    expect(errorSpy).toHaveBeenCalledWith(
      'Invalid first operand: "abc". Please provide a valid number.',
    );
  });

  test("returns 1 for unsupported operator", () => {
    const exitCode = run(["2", "%", "3"]);

    expect(exitCode).toBe(1);
    expect(errorSpy).toHaveBeenCalledWith(
      'Unsupported operator "%". Use one of: +, -, *, /',
    );
  });

  test("returns 1 for division by zero", () => {
    const exitCode = run(["20", "/", "0"]);

    expect(exitCode).toBe(1);
    expect(errorSpy).toHaveBeenCalledWith("Division by zero is not allowed.");
  });
});
