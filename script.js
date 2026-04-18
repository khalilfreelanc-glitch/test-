let display = document.getElementById('display');
let currentInput = '';
let operator = '';
let previousInput = '';

document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        if ((value >= '0' && value <= '9') || value === '.') {
            currentInput += value;
            display.value = currentInput;
        } else if (['+', '-', '*', '/'].includes(value)) {
            if (currentInput) {
                previousInput = currentInput;
                operator = value;
                currentInput = '';
            }
        } else if (value === '=') {
            if (previousInput && currentInput && operator) {
                try {
                    const result = eval(previousInput + operator + currentInput);
                    display.value = result;
                    currentInput = result.toString();
                    previousInput = '';
                    operator = '';
                } catch (error) {
                    display.value = 'Error';
                    currentInput = '';
                    previousInput = '';
                    operator = '';
                }
            }
        } else if (value === 'C') {
            currentInput = '';
            previousInput = '';
            operator = '';
            display.value = '';
        }
    });
});