let historyList = JSON.parse(localStorage.getItem("bmiHistory")) || [];

function calculateBMI() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value / 100;

    if (!weight || !height) {
        alert("Please enter all values");
        return;
    }

    let bmi = (weight / (height * height)).toFixed(2);
    let resultText = "";
    let className = "";

    if (bmi < 18.5) {
        resultText = "Underweight";
        className = "result-under";
    } else if (bmi < 25) {
        resultText = "Normal";
        className = "result-normal";
    } else {
        resultText = "Overweight";
        className = "result-over";
    }

    let result = document.getElementById("result");
    result.innerText = `BMI: ${bmi} (${resultText})`;
    result.className = className;

    saveHistory(bmi, resultText);
    displayHistory();
}

function saveHistory(bmi, status) {
    historyList.push(`${new Date().toLocaleDateString()} - BMI: ${bmi} (${status})`);
    localStorage.setItem("bmiHistory", JSON.stringify(historyList));
}

function displayHistory() {
    let history = document.getElementById("history");
    history.innerHTML = "";

    historyList.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item;
        history.appendChild(li);
    });
}

displayHistory();
