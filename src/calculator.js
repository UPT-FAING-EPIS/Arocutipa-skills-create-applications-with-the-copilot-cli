#!/usr/bin/env node

/**
 * Supported operations:
 * - addition (+)
 * - subtraction (-)
 * - multiplication (*)
 * - division (/)
 * - modulo (%)
 * - exponentiation (^ or **)
 * - square root (sqrt)
 */

const BINARY_OPERATORS = ["+", "-", "*", "/", "%", "^", "**"];
const UNARY_OPERATORS = ["sqrt"];
const SUPPORTED_OPERATOR_LIST = [...BINARY_OPERATORS, ...UNARY_OPERATORS].join(", ");

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero is not allowed.");
  }
  return a / b;
}

function modulo(a, b) {
  if (b === 0) {
    throw new Error("Modulo by zero is not allowed.");
  }
  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error("Square root of a negative number is not allowed.");
  }
  return Math.sqrt(n);
}

function parseNumber(input, label) {
  const value = Number(input);
  if (!Number.isFinite(value)) {
    return {
      error: `Invalid ${label}: "${input}". Please provide a valid number.`,
    };
  }
  return { value };
}

function calculate(a, operator, b) {
  switch (operator) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "*":
      return multiply(a, b);
    case "/":
      return divide(a, b);
    case "%":
      return modulo(a, b);
    case "^":
    case "**":
      return power(a, b);
    case "sqrt":
      return squareRoot(a);
    default:
      throw new Error(
        `Unsupported operator "${operator}". Use one of: ${SUPPORTED_OPERATOR_LIST}`,
      );
  }
}

function printUsage() {
  console.log("Usage: node src/calculator.js <number1> <operator> <number2>");
  console.log("Usage: node src/calculator.js sqrt <number>");
  console.log("Example: node src/calculator.js 8 * 7");
  console.log("Example: node src/calculator.js sqrt 81");
}

function run(argv) {
  if (argv.length === 2) {
    const [operator, input] = argv;
    if (!UNARY_OPERATORS.includes(operator)) {
      console.error(
        `Unsupported operator "${operator}". Use one of: ${SUPPORTED_OPERATOR_LIST}`,
      );
      return 1;
    }

    const inputResult = parseNumber(input, "operand");
    if (inputResult.error) {
      console.error(inputResult.error);
      return 1;
    }

    if (operator === "sqrt" && inputResult.value < 0) {
      console.error("Square root of a negative number is not allowed.");
      return 1;
    }

    const result = calculate(inputResult.value, operator);
    console.log(result);
    return 0;
  }

  if (argv.length !== 3) {
    printUsage();
    return 1;
  }

  const [leftInput, operator, rightInput] = argv;

  const leftResult = parseNumber(leftInput, "first operand");
  if (leftResult.error) {
    console.error(leftResult.error);
    return 1;
  }

  const rightResult = parseNumber(rightInput, "second operand");
  if (rightResult.error) {
    console.error(rightResult.error);
    return 1;
  }

  if (!BINARY_OPERATORS.includes(operator)) {
    console.error(`Unsupported operator "${operator}". Use one of: ${SUPPORTED_OPERATOR_LIST}`);
    return 1;
  }

  if (operator === "/" && rightResult.value === 0) {
    console.error("Division by zero is not allowed.");
    return 1;
  }

  if (operator === "%" && rightResult.value === 0) {
    console.error("Modulo by zero is not allowed.");
    return 1;
  }

  const result = calculate(leftResult.value, operator, rightResult.value);
  console.log(result);
  return 0;
}

if (require.main === module) {
  process.exit(run(process.argv.slice(2)));
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
  calculate,
  run,
};
