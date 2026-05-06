 document.addEventListener("DOMContentLoaded", () => {

    window.changeBackground = function () {
        document.body.style.backgroundColor =
            "#" + Math.floor(Math.random() * 16777215).toString(16);
    };

    const form = document.getElementById("userForm");
    const input = document.getElementById("userInput");
    const output = document.getElementById("greetingOutput");
    const bonusButton = document.getElementById("bonusButton");


    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = input.value.trim();

        if (name) {
            output.textContent = `Welcome, ${name}! Enjoy exploring the Kawasaki ZX10R.`;
        } else {
            output.textContent = "Please enter your name so I can greet you.";
        }
    });

    
    bonusButton.addEventListener("click", () => {
        alert("You clicked the bonus button — event listener working!");
    });
});