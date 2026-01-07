const display = document.getElementById('display');
const historyDisplay = document.getElementById('history');
const buttons = document.querySelectorAll('button');

let displayValue = '0';
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

function updateDisplay() {
    display.textContent = displayValue;
}

function handleNumber(num) {
    if (waitingForSecondOperand) {
        displayValue = num;
        waitingForSecondOperand = false;
    } else {
        displayValue = displayValue === '0' ? num : displayValue + num;
    }
}

function handleDecimal() {
    if (waitingForSecondOperand) {
        displayValue = '0.';
        waitingForSecondOperand = false;
        return;
    }

    if (!displayValue.includes('.')) {
        displayValue += '.';
    }
}

function handleOperator(nextOperator) {
    const inputValue = parseFloat(displayValue);

    if (operator && waitingForSecondOperand) {
        operator = nextOperator;
        historyDisplay.textContent = `${firstOperand} ${getOperatorSymbol(operator)}`;
        return;
    }

    if (firstOperand === null) {
        firstOperand = inputValue;
    } else if (operator) {
        const result = calculate(firstOperand, inputValue, operator);
        displayValue = `${parseFloat(result.toFixed(7))}`;
        firstOperand = result;
    }

    waitingForSecondOperand = true;
    operator = nextOperator;
    historyDisplay.textContent = `${firstOperand} ${getOperatorSymbol(operator)}`;
}

function calculate(first, second, op) {
    if (op === 'add') return first + second;
    if (op === 'subtract') return first - second;
    if (op === 'multiply') return first * second;
    if (op === 'divide') return first / second;
    return second;
}

function getOperatorSymbol(op) {
    if (op === 'add') return '+';
    if (op === 'subtract') return '−';
    if (op === 'multiply') return '×';
    if (op === 'divide') return '÷';
    return '';
}

function handleEqual() {
    if (operator === null) return;

    const inputValue = parseFloat(displayValue);
    const result = calculate(firstOperand, inputValue, operator);

    historyDisplay.textContent = `${firstOperand} ${getOperatorSymbol(operator)} ${inputValue} =`;
    displayValue = `${parseFloat(result.toFixed(7))}`;
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = true; // resets state so next number starts new
}

function reset() {
    displayValue = '0';
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    historyDisplay.textContent = '';
}

function deleteLast() {
    if (waitingForSecondOperand) return;

    displayValue = displayValue.slice(0, -1);
    if (displayValue === '') displayValue = '0';
}

function handlePercent() {
    const currentValue = parseFloat(displayValue);
    displayValue = `${currentValue / 100}`;
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        const num = button.dataset.num;

        if (num !== undefined) {
            if (num === '.') {
                handleDecimal();
            } else {
                handleNumber(num);
            }
        } else if (action) {
            if (action === 'add' || action === 'subtract' || action === 'multiply' || action === 'divide') {
                handleOperator(action);
            } else if (action === 'calculate') {
                handleEqual();
            } else if (action === 'all-clear') {
                reset();
            } else if (action === 'delete') {
                deleteLast();
            } else if (action === 'percent') {
                handlePercent();
            }
        }
        updateDisplay();
    });
});
