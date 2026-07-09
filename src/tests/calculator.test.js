const {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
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

  test("calculates modulo", () => {
    expect(modulo(10, 3)).toBe(1);
  });

  test("calculates exponentiation", () => {
    expect(power(2, 4)).toBe(16);
  });

  test("calculates square root", () => {
    expect(squareRoot(81)).toBe(9);
  });
});

describe("calculate", () => {
  test("matches examples from the image", () => {
    expect(calculate(2, "+", 3)).toBe(5);
    expect(calculate(10, "-", 4)).toBe(6);
    expect(calculate(45, "*", 2)).toBe(90);
    expect(calculate(20, "/", 5)).toBe(4);
  });

  test("supports modulo and exponentiation", () => {
    expect(calculate(10, "%", 3)).toBe(1);
    expect(calculate(2, "^", 5)).toBe(32);
    expect(calculate(2, "**", 5)).toBe(32);
  });

  test("supports square root", () => {
    expect(calculate(49, "sqrt")).toBe(7);
  });

  test("matches extended operation examples from the image", () => {
    expect(calculate(5, "%", 2)).toBe(1);
    expect(calculate(2, "^", 3)).toBe(8);
    expect(calculate(16, "sqrt")).toBe(4);
  });

  test("throws for unsupported operators", () => {
    expect(() => calculate(1, "?", 2)).toThrow(
      'Unsupported operator "?". Use one of: +, -, *, /, %, ^, **, sqrt',
    );
  });

  test("throws for division by zero", () => {
    expect(() => calculate(20, "/", 0)).toThrow("Division by zero is not allowed.");
  });

  test("throws for modulo by zero", () => {
    expect(() => calculate(20, "%", 0)).toThrow("Modulo by zero is not allowed.");
  });

  test("throws for square root of negative number", () => {
    expect(() => calculate(-4, "sqrt")).toThrow(
      "Square root of a negative number is not allowed.",
    );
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
    expect(errorSpy).toHaveBeenCalledWith(
      'Unsupported operator "2". Use one of: +, -, *, /, %, ^, **, sqrt',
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
    const exitCode = run(["2", "?", "3"]);

    expect(exitCode).toBe(1);
    expect(errorSpy).toHaveBeenCalledWith(
      'Unsupported operator "?". Use one of: +, -, *, /, %, ^, **, sqrt',
    );
  });

  test("returns 1 for division by zero", () => {
    const exitCode = run(["20", "/", "0"]);

    expect(exitCode).toBe(1);
    expect(errorSpy).toHaveBeenCalledWith("Division by zero is not allowed.");
  });

  test("returns 1 for modulo by zero", () => {
    const exitCode = run(["20", "%", "0"]);

    expect(exitCode).toBe(1);
    expect(errorSpy).toHaveBeenCalledWith("Modulo by zero is not allowed.");
  });

  test("prints result for square root", () => {
    const exitCode = run(["sqrt", "81"]);

    expect(exitCode).toBe(0);
    expect(logSpy).toHaveBeenCalledWith(9);
    expect(errorSpy).not.toHaveBeenCalled();
  });

  test("returns 1 for square root of a negative number", () => {
    const exitCode = run(["sqrt", "-9"]);

    expect(exitCode).toBe(1);
    expect(errorSpy).toHaveBeenCalledWith("Square root of a negative number is not allowed.");
  });
});
