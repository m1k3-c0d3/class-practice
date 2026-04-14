const add  = (a, b) => {
    return a + b;
}

const subtract = (a, b) => {
    return a - b;
}

const multiply = (a, b) => {
    return a * b;
}

const divide = (a, b) => {
    if (b === 0) {
        console.log("Cannot divide by zero");
        return null;
    }
    return a / b;
}

const pi = 3.14159;

// Export: Expose the functions and constant to be used in other files
module.exports = {
    add,
    subtract,
    multiply,
    divide,
    pi
}