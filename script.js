// Get references to input fields, buttons, and the div
const colorInput = document.getElementById("colorInput");
const textInput = document.getElementById("textInput");
const bgBtn = document.getElementById("bgBtn");
const textBtn = document.getElementById("textBtn");
const box = document.getElementById("box");

// Change Background Color when "Change Background" button is clicked
bgBtn.addEventListener("click", function () {
    const colorValue = colorInput.value.trim();

    // Validate color by creating a temporary element
    const temp = document.createElement("div");
    temp.style.backgroundColor = colorValue;

    // If browser rejects invalid color, temp.style.backgroundColor will be empty
    if (temp.style.backgroundColor === "") {
        alert("Invalid color name!");
    } else {
        box.style.backgroundColor = colorValue;
    }
});

// Update Text Content when "Update Text" button is clicked
textBtn.addEventListener("click", function () {
    const textValue = textInput.value.trim();

    if (textValue === "") {
        alert("Please enter some text!");
    } else {
        box.textContent = textValue;
    }
});
