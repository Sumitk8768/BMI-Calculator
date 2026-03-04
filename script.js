const form = document.querySelector('form');
const bmiValue = document.querySelector("#bmi-value")
const bmiStatus = document.querySelector("#bmi-status")
const history = document.querySelector('.history-list')
const heightInput = document.querySelector("#height")
const weightInput = document.querySelector("#weight")
const resetBtn = document.querySelector("#reset-btn")
let bmiHistory = JSON.parse(localStorage.getItem("bmiHistory")) || [];

function renderHistory() {
    history.innerHTML = "";

    bmiHistory.forEach(item => {
        const li = document.createElement("li");

        li.innerHTML = `
        <span>Height: ${item.height}</span>
        <span>Weight: ${item.weight}</span>
        <span>BMI: ${item.bmi}</span>
        `;

        history.appendChild(li);
    });
}
renderHistory();



form.addEventListener("submit", function (e) {
    e.preventDefault();
    const weightUnit = document.querySelector('#weight-unit').value;
    const heightUnit = document.querySelector('#height-unit').value;
    let conversionFactor;
    let factor;
    if (heightUnit == 'cm') conversionFactor = 1;
    else if (heightUnit == 'm') conversionFactor = 100;
    else if (heightUnit == 'ft') conversionFactor = 30.48;

    if (weightUnit == 'kg') factor = 1;
    else if (weightUnit == 'g') factor = 0.001;
    else if (weightUnit == 'lb') factor = 0.453592;

    const height = Number(heightInput.value) * conversionFactor;
    const weight = Number(weightInput.value) * factor;
    const bmi = Number((weight / ((height / 100) ** 2)).toFixed(2))
    bmiValue.textContent = bmi;

    const record = {
        height: heightInput.value + heightUnit,
        weight: weightInput.value + weightUnit,
        bmi: bmi
    };
    bmiHistory.unshift(record);
    if (bmiHistory.length > 10) {
    bmiHistory.pop();}
    localStorage.setItem("bmiHistory", JSON.stringify(bmiHistory));
    renderHistory()


    if (bmi < 18.5) {
        bmiStatus.textContent = "Underweight"
        bmiStatus.style.color = "orange"
    }
    else if (bmi < 25) {
        bmiStatus.textContent = "Normal weight"
        bmiStatus.style.color = "green"
    }
    else if (bmi < 30) {
        bmiStatus.textContent = "Overweight"
        bmiStatus.style.color = "orange"
    }
    else if (bmi >= 30) {
        bmiStatus.textContent = "Obese"
        bmiStatus.style.color = "red"
    }

    heightInput.value = "";
    weightInput.value = "";

})

resetBtn.addEventListener("click", function () {

    heightInput.value = ""
    weightInput.value = ""

    bmiValue.textContent = "-"
    bmiStatus.textContent = ""

    history.innerHTML = ""

    bmiHistory = []
    localStorage.removeItem("bmiHistory")

})