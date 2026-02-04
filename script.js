
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const operationSelect = document.querySelector('select');
const resultDiv = document.getElementById('result');

function calculate() {
    const number1 = parseFloat(num1.value);
    const number2 = parseFloat(num2.value);
    const operation = operationSelect.value;
    let result=0;

    if (operation === '1') {
        result = number1 + number2;
    }
    else if (operation === '2') {
        result = number1 - number2;
    }
    else if (operation === '3') {
        result = number1 * number2;
    }
    else if (operation === '4') {
        if (number2 === 0) {
            result = 'Error: Division by zero';
        }
        else {
            result = number1 / number2;
        }
    }
    else {
        result = 'Invalid operation';
    }

    resultDiv.textContent = `Result: ${result}`;
}

