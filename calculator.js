let currentInput = '';
let expression = '';
let justCalculated = false;

function updateDisplay() {
  document.getElementById('expression').textContent = expression;
  document.getElementById('result').textContent = currentInput || '0';
}

function appendDigit(digit) {
  if (justCalculated) {
    currentInput = '';
    expression = '';
    justCalculated = false;
  }
  if (currentInput.length >= 12) return;
  currentInput += digit;
  updateDisplay();
}

function appendDot() {
  if (justCalculated) {
    currentInput = '0';
    expression = '';
    justCalculated = false;
  }
  if (currentInput.includes('.')) return;
  currentInput = (currentInput || '0') + '.';
  updateDisplay();
}

function appendOperator(op) {
  justCalculated = false;
  if (currentInput === '' && expression === '') return;

  if (currentInput !== '') {
    expression += currentInput + ' ' + op + ' ';
    currentInput = '';
  } else {
    // Replace the last operator
    expression = expression.trimEnd().slice(0, -1) + op + ' ';
  }
  updateDisplay();
}

function calculate() {
  if (currentInput === '' && expression === '') return;
  const full = expression + (currentInput || '0');
  try {
    const result = Function('"use strict"; return (' + full + ')')();
    const rounded = parseFloat(result.toFixed(10));
    expression = full + ' =';
    currentInput = String(rounded);
    justCalculated = true;
    updateDisplay();
  } catch {
    currentInput = 'Error';
    expression = '';
    updateDisplay();
  }
}

function clearAll() {
  currentInput = '';
  expression = '';
  justCalculated = false;
  updateDisplay();
}

function toggleSign() {
  if (!currentInput || currentInput === '0') return;
  currentInput = currentInput.startsWith('-')
    ? currentInput.slice(1)
    : '-' + currentInput;
  updateDisplay();
}
