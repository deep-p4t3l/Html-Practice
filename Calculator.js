const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        const value = button.innerText;

        if (value === "=") {
            try {
                // Prevent 'undefined' from showing if '=' is clicked when empty
                if (display.value !== "") {
                    display.value = eval(display.value);
                }
            } catch (error) {
                display.value = "Error";
            }
        } else if (value === "C") {
            display.value = "";
        } else if (value === "←") {
            // Remove the last character from the string
            display.value = display.value.slice(0, -1);
        } else {
            // If 'Error' is on screen, replace it instead of typing after it
            if (display.value === "Error") {
                display.value = value;
            } else {
                display.value += value;
            }
        }
    });
});