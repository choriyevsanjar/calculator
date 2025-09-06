const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    let value = button.textContent;

    if (value === "C") {
      display.value = "";
    } else if (value === "DEL") {
      display.value = display.value.slice(0, -1);
    } else if (value === "=") {
      try {
        let expression = display.value.replace(/÷/g, "/");
        display.value = eval(expression);
      } catch {
        display.value = "Error";
      }
    } else {
      if (value === "÷") {
        value = "÷";
      }
      display.value += value;
    }
  });
});
