const display = document.getElementById('display');

function appendNumber(number) {
  if (display.value === '0' && number !== '.') {
    display.value = number;
  } else {
    display.value += number;
  }
}

function appendOperator(operator) {
  const lastChar = display.value.slice(-1);
  if (['+', '-', '*', '/'].includes(lastChar)) {
    // Replace last operator with new operator
    display.value = display.value.slice(0, -1) + operator;
  } else if (display.value !== '') {
    display.value += operator;
  }
}

function clearDisplay() {
  display.value = '';
}

function calculateResult() {
  try {
    // Use eval carefully - here for simple calculator only
    const result = eval(display.value);
    display.value = result;
  } catch (e) {
    display.value = 'Error';
  }
}
