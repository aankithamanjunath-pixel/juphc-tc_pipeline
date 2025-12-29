const express = require("express");
const app = express();

const taxBrackets = [
  { limit: 250000, rate: 0 },
  { limit: 500000, rate: 0.05 }
];

function calculateTax(income) {
  if (income > 500000) {
    return income * 0.05;
  }
  return 0;
}

app.get("/", (req, res) => {
  res.send("Tax Calculator App Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

module.exports = calculateTax;
