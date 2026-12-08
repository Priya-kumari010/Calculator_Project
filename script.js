function calculate(operator) {

    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    let result;

    if (operator === '+') {
        result = a + b;
    }
    else if (operator === '-') {
        result = a - b;
    }
    else if (operator === '*') {
        result = a * b;
    }
    else if (operator === '/') {
        result = b !== 0 ? a / b : "Cannot divide by zero";
    }

    document.getElementById("result").innerText =
        "Result: " + result;
}