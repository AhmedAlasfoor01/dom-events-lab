/*-------------------------------- Constants --------------------------------*/


/*-------------------------------- Variables --------------------------------*/
let currentNumber = '0';
let previousNumber = null;
let currentOperator = null;
let waitingForOperand = false;

/*------------------------ Cached Element References ------------------------*/
const buttons = document.querySelectorAll('.button');
const calculator = document.querySelector('#calculator');
const display = document.getElementById('display');

/*----------------------------- Event Listeners -----------------------------*/

buttons.forEach(function(button) {
    button.addEventListener('click', function(event) {
       
        console.log(event.target.innerText);

        if (event.target.classList.contains('number')) {
         
        } else if (event.target.classList.contains('operator')) {
         
        } else if (event.target.classList.contains('equals')) {
           
        }
    });
});


calculator.addEventListener('click', (event) => {
    console.log(event.target.innerText);
    
    const action = event.target.dataset.action;
    const buttonText = event.target.innerText;
    
    switch (action) {
        case 'number':
            handleNumber(event.target.dataset.number);
            break;
        case 'operator':
            handleOperator(event.target.dataset.operator);
            break;
        case 'equals':
            handleEquals();
            break;
        case 'clear':
            handleClear();
            break;
    }
});

/*-------------------------------- Functions --------------------------------*/
function handleNumber(number) {
    console.log(`Number pressed: ${number}`);
    
    if (waitingForOperand) {
        currentNumber = number;
        waitingForOperand = false;
    } else {
        if (currentNumber === '0') {
            currentNumber = number;
        } else {
            currentNumber = currentNumber + number;
        }
    }
    
    updateDisplay();
}

function handleOperator(nextOperator) {
    console.log(`Operator pressed: ${nextOperator}`);
    
    const inputValue = parseFloat(currentNumber);

    if (previousNumber === null) {
        previousNumber = inputValue;
    } else if (currentOperator) {
        const currentValue = previousNumber || 0;
        const newValue = calculate(currentValue, inputValue, currentOperator);
        
        currentNumber = newValue;
        previousNumber = parseFloat(newValue);
    }

    waitingForOperand = true;
    currentOperator = nextOperator;
    
    updateDisplay();
}

function handleEquals() {
    console.log('Equals pressed');
    
    const inputValue = parseFloat(currentNumber);

    if (previousNumber !== null && currentOperator) {
        const newValue = calculate(previousNumber, inputValue, currentOperator);
        currentNumber = newValue;
        previousNumber = null;
        currentOperator = null;
        waitingForOperand = true;
        
        updateDisplay();
    }
}

function handleClear() {
    console.log('Clear pressed - resetting calculator');
    currentNumber = '0';
    previousNumber = null;
    currentOperator = null;
    waitingForOperand = false;
    
    updateDisplay();
}

function calculate(firstOperand, secondOperand, operator) {
    const first = parseFloat(firstOperand);
    const second = parseFloat(secondOperand);
    
    switch (operator) {
        case '+':
            return (first + second).toString();
        case '-':
            return (first - second).toString();
        case '×':
        case '*':
            return (first * second).toString();
        case '÷':
        case '/':
            if (second === 0) {
                return 'Error';
            }
            return (first / second).toString();
        case '%':
            return (first % second).toString();
        default:
            return secondOperand;
    }
}

function updateDisplay() {
    if (display) {
        display.textContent = currentNumber;
    }
}









