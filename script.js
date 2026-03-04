const form = document.querySelector('form');
const bmiValue = document.querySelector("#bmi-value")
const bmiStatus = document.querySelector("#bmi-status")
const history = document.querySelector('.history-list')
const heightInput = document.querySelector("#height")
const weightInput = document.querySelector("#weight")
const resetBtn = document.querySelector("#reset-btn")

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


    const newElement = document.createElement('li');
    newElement.innerHTML = `<span>Height: ${heightInput.value}${heightUnit}</span>
                            <span>Weight: ${weightInput.value}${weightUnit}</span>
                            <span>BMI: ${bmi}</span>
    `;
    history.prepend(newElement)

    heightInput.value = "";
    weightInput.value = "";

    resetBtn.addEventListener("click", function(){
    heightInput.value = ""
    weightInput.value = ""
    bmiValue.textContent = "-"
    bmiStatus.textContent = ""
})
})

