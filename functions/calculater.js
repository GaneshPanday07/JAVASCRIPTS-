
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => (b === 0 ? "Error: Div by 0" : a / b);


function calculate(num1, operator, num2) {
  const a = parseFloat(num1);
  const b = parseFloat(num2);

  switch (operator) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "*":
      return multiply(a, b);
    case "/":
      return divide(a, b);
    default:
      return "Invalid Operator";
  }
}

// Example usage:
console.log(calculate(10, "+", 5)); // Outputs: 15
console.log(calculate(12, "*", 3)); // Outputs: 36
console.log(calculate(8, "/", 0)); // Outputs: Error: Div by 0
