const displayEl = document.getElementById("display");
let current = "0";
let formula = "";
let evaluated = false;

const isOp = (ch) => ["+", "-", "*", "/"].includes(ch);

function updateDisplay(val) {
  displayEl.textContent = val;
}

function handleClear() {
  current = "0";
  formula = "";
  evaluated = false;
  updateDisplay(current);
}

function handleDigit(d) {
  if (evaluated) {
    current = d;
    formula = d === "0" ? "" : d;
    evaluated = false;
    updateDisplay(current);
    return;
  }
  if (isOp(current)) {
    current = d;
    formula += d;
  } else if (current === "0") {
    if (d === "0") return;
    current = d;
    formula = formula.slice(0, -1) + d;
    if (!formula) formula = d;
  } else {
    current += d;
    formula += d;
  }
  updateDisplay(current);
}

function handleDecimal() {
  if (evaluated) {
    current = "0.";
    formula = "0.";
    evaluated = false;
    updateDisplay(current);
    return;
  }
  if (isOp(current)) {
    current = "0.";
    formula += "0.";
    updateDisplay(current);
    return;
  }
  if (current.includes(".")) return;
  if (!formula) formula = "0";
  current += ".";
  formula += ".";
  updateDisplay(current);
}

function handleOperator(op) {
  if (evaluated) {
    formula = current + op;
    current = op;
    evaluated = false;
    updateDisplay(current);
    return;
  }
  if (!formula) {
    if (op === "-") {
      formula = "-";
      current = "-";
      updateDisplay(current);
    }
    return;
  }
  if (/[+\-*/]{2}$/.test(formula)) {
    if (op !== "-") {
      formula = formula.slice(0, -2) + op;
    }
  } else if (/[+\-*/]$/.test(formula)) {
    if (op === "-" && !formula.endsWith("-")) {
      formula += "-";
    } else {
      formula = formula.slice(0, -1) + op;
    }
  } else {
    formula += op;
  }
  current = op;
  updateDisplay(current);
}

function handleEquals() {
  if (!formula) return;
  let expr = formula.replace(/[+\-*/]+$/, "");
  if (!expr) return;
  expr = expr.replace(/--/g, "+");
  try {
    const raw = Function('"use strict"; return (' + expr + ')')();
    const rounded = Math.round(raw * 1e12) / 1e12;
    current = String(rounded);
    formula = current;
    evaluated = true;
    updateDisplay(current);
  } catch (e) {
    current = "Error";
    formula = "";
    evaluated = true;
    updateDisplay(current);
  }
}

document.getElementById("clear").addEventListener("click", handleClear);
document.getElementById("equals").addEventListener("click", handleEquals);
document.getElementById("decimal").addEventListener("click", handleDecimal);
document.getElementById("add").addEventListener("click", () => handleOperator("+"));
document.getElementById("subtract").addEventListener("click", () => handleOperator("-"));
document.getElementById("multiply").addEventListener("click", () => handleOperator("*"));
document.getElementById("divide").addEventListener("click", () => handleOperator("/"));

["zero","one","two","three","four","five","six","seven","eight","nine"].forEach((id, idx) => {
  document.getElementById(id).addEventListener("click", () => handleDigit(String(idx)));
});