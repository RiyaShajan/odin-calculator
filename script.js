const screen = document.querySelector('.calculator-screen');
const buttons = document.querySelectorAll('button');
const operatorButtons = document.querySelectorAll('.operator');

let firstNumber = '';
let secondNumber = '';
let operator = '';

/* ---------- Helpers ---------- */

function updateScreen() {
  screen.value = `${firstNumber} ${operator} ${secondNumber}`.trim();
}

function clearActiveOperators() {
  operatorButtons.forEach(btn => btn.classList.remove('active'));
}

/* ---------- Core Logic ---------- */

function handleNumber(number) {
  if (operator === '') {
    if (number === '.' && firstNumber.includes('.')) return;
    firstNumber += number;
  } else {
    if (number === '.' && secondNumber.includes('.')) return;
    secondNumber += number;
  }
  updateScreen();
}

function handleOperator(op, button) {
  if (firstNumber === '') return;

  if (secondNumber !== '') {
    calculate();
  }

  operator = op;
  clearActiveOperators();
  button.classList.add('active');
  updateScreen();
}

function calculate() {
  if (firstNumber === '' || secondNumber === '' || operator === '') return;

  let a = parseFloat(firstNumber);
  let b = parseFloat(secondNumber);
  let result;

  switch (operator) {
    case '+':
      result = a + b;
      break;
    case '-':
      result = a - b;
      break;
    case '*':
      result = a * b;
      break;
    case '/':
      result = b === 0 ? 'Error' : a / b;
      break;
    default:
      return;
  }

  screen.value = result;
  firstNumber = result.toString();
  secondNumber = '';
  operator = '';
  clearActiveOperators();
}

function clearAll() {
  firstNumber = '';
  secondNumber = '';
  operator = '';
  screen.value = '';
  clearActiveOperators();
}

function backspace() {
  if (operator === '') {
    firstNumber = firstNumber.slice(0, -1);
  } else if (secondNumber !== '') {
    secondNumber = secondNumber.slice(0, -1);
  } else {
    operator = '';
    clearActiveOperators();
  }
  updateScreen();
}

/* ---------- Event Listeners ---------- */

buttons.forEach(button => {
  const value = button.value;

  button.addEventListener('click', () => {
    if (!isNaN(value) || value === '.') {
      handleNumber(value);
      return;
    }

    if (button.classList.contains('operator') && value !== '=') {
      handleOperator(value, button);
      return;
    }

    if (value === '=') {
      calculate();
      return;
    }

    if (value === 'all-clear') {
      clearAll();
      return;
    }
  });
});
