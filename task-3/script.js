function appendValue(value) {
    let screenDisplay = document.getElementById("display");
    if (value === '.' && screenDisplay.value.includes('.')) {
        return;
    }
    screenDisplay.value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function deleteLast() {
    let screenDisplay = document.getElementById("display");
    screenDisplay.value = screenDisplay.value.slice(0, -1);
}

function calculate() {
    let screenDisplay = document.getElementById("display");
    if (screenDisplay.value === "") {
        return;
    }
    try {
        let calculatedOutput = Function('"use strict"; return (' + screenDisplay.value + ')')();
        if (calculatedOutput === Infinity || isNaN(calculatedOutput)) {
            screenDisplay.value = "Error";
        } else {
            if (calculatedOutput.toString().includes('.')) {
                calculatedOutput = parseFloat(calculatedOutput.toFixed(4));
            }
            screenDisplay.value = calculatedOutput;
        }
    } catch (error) {
        screenDisplay.value = "Error";
    }
}


