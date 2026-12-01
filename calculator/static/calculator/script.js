
let display = document.getElementById("display");
let message = document.getElementById("message");

function appendValue(value) {
    message.innerText = "";

    if (display.value === "0" || display.value === "Error") {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = "0";
    message.innerText = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);

    if (display.value === "") {
        display.value = "0";
    }
}

function calculate() {
    try {
        let expression = display.value;

        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid operation");
        }

        display.value = Number(result.toPrecision(12));

    } catch (error) {
        message.innerText = "Invalid operation!";
    }
}
