import { add, subtract, multiply, divide, power } from "./operations.js";
const results = {
  sum: add(10, 20),
  diff: subtract(100, 44),
  product: multiply(8, 6),
  quotient: divide(40, 5),
  pow: power(3, 4)
};

Object.entries(results).forEach(([key, value]) => {
  console.log(`${key} → ${value}`);
});
