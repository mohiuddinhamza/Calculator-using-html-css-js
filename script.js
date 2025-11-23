let display = document.getElementById("display");

function appendCharacter(char) {
    if(display.value === "Error") {
        display.value = "";
    }
    display.value += char;
}

function cleardisplay() {
    display.value = "";
}

function Calculate() {
    try {
        // Evaluate the math
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}