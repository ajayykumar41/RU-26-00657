// Get input elements and result display
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDisplay = document.getElementById("result");

// Separate function for Addition
function add(a, b) {
    return a + b;
}

// Separate function for Subtraction
function subtract(a, b) {
    return a - b;
}

// Separate function for Multiplication
function multiply(a, b) {
    return a * b;
}

// Separate function for Division with zero check
function divide(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero";
    }
    return a / b;
}

// Helper function to read numbers and check if empty
function getNumbers() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);

    if (isNaN(a) || isNaN(b)) {
        resultDisplay.textContent = "Please enter both numbers.";
        return null;
    }
    return { a, b };
}

// Event listeners for button clicks
document.getElementById("addBtn").addEventListener("click", function () {
    const nums = getNumbers();
    if (nums) {
        resultDisplay.textContent = "Result: " + nums.a + " + " + nums.b + " = " + add(nums.a, nums.b);
    }
});

document.getElementById("subBtn").addEventListener("click", function () {
    const nums = getNumbers();
    if (nums) {
        resultDisplay.textContent = "Result: " + nums.a + " - " + nums.b + " = " + subtract(nums.a, nums.b);
    }
});

document.getElementById("mulBtn").addEventListener("click", function () {
    const nums = getNumbers();
    if (nums) {
        resultDisplay.textContent = "Result: " + nums.a + " × " + nums.b + " = " + multiply(nums.a, nums.b);
    }
});

document.getElementById("divBtn").addEventListener("click", function () {
    const nums = getNumbers();
    if (nums) {
        if (nums.b === 0) {
            resultDisplay.textContent = "Result: " + divide(nums.a, nums.b);
        } else {
            resultDisplay.textContent = "Result: " + nums.a + " ÷ " + nums.b + " = " + divide(nums.a, nums.b);
        }
    }
});