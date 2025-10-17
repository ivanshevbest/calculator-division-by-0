function calculate() {
    const input1 = document.getElementById('input1').value;
    const operation = document.getElementById('operation').value;
    const input2 = document.getElementById('input2').value;
    const resultElement = document.getElementById('result');

    if (input1 === '') {
        resultElement.textContent = 'Пожалуйста, введите первое число.';
        return;
    }

    const num1 = parseFloat(input1);
    let num2;

    if (operation === 'sqrt' || operation === 'sin' || operation === 'cos') {
        num2 = null;
    } else {
        if (input2 === '') {
            resultElement.textContent = 'Пожалуйста, введите второе число.';
            return;
        }
        num2 = parseFloat(input2);
    }

    if (isNaN(num1) || (num2 !== null && isNaN(num2))) {
        resultElement.textContent = 'Пожалуйста, введите действительные числа.';
        return;
    }

    let result;

    switch (operation) {
        case 'add':
            result = num1 + num2;
            break;
        case 'subtract':
            result = num1 - num2;
            break;
        case 'multiply':
            result = num1 * num2;
            break;
        case 'divide':
            if (num2 === 0) {
                resultElement.textContent = 'Результат: ∞ (бесконечность)';
                return;
            }
            result = num1 / num2;
            break;
        case 'sqrt':
            if (num1 < 0) {
                resultElement.textContent = 'Квадратный корень из отрицательного числа не определен.';
                return;
            }
            result = Math.sqrt(num1);
            break;
        case 'sin':
            result = Math.sin(num1);
            break;
        case 'cos':
            result = Math.cos(num1);
            break;
        default:
            resultElement.textContent = 'Неизвестная операция.';
            return;
    }

    resultElement.textContent = `Результат: ${result}`;
}
