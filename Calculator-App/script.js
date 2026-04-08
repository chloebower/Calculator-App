// Create a reference to the display input field
const display = document.getElementById("display");

// Append a value to the display
function appendToDisplay(input) {
    // Adds the clicked buttons value to the display
    display.value += input;
}

// Clears the display
function clearDisplay() {
    display.value = "";
}

// Evaluate the expression in the display
function calculate() {
    try {
        // eval() calculates the string in the display
        display.value = eval(display.value);
    }
    catch(error) {
        // If expression in invalid display error
        display.value = "Error";
    }
}