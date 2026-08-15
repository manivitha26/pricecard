function calculateBMI() {

    const weight = parseFloat(
        document.getElementById("weight").value
    );

    const height = parseFloat(
        document.getElementById("height").value
    );

    const error = document.getElementById("error");

    const result = document.getElementById("result");

    const bmiValue = document.getElementById("bmiValue");

    const bmiCategory =
        document.getElementById("bmiCategory");


    // Clear previous error
    error.textContent = "";


    // Validate input
    if (
        isNaN(weight) ||
        isNaN(height) ||
        weight <= 0 ||
        height <= 0
    ) {

        result.classList.add("hidden");

        error.textContent =
            "Please enter valid height and weight.";

        return;
    }


    // Convert height from cm to meters
    const heightInMeters = height / 100;


    // Calculate BMI
    const bmi =
        weight /
        (heightInMeters * heightInMeters);


    // Display BMI
    bmiValue.textContent =
        bmi.toFixed(1);


    // Determine category
    let category = "";

    if (bmi < 18.5) {

        category = "Underweight";

    } else if (bmi < 25) {

        category = "Normal Weight";

    } else if (bmi < 30) {

        category = "Overweight";

    } else {

        category = "Obese";
    }


    bmiCategory.textContent = category;

    result.classList.remove("hidden");
}


function resetCalculator() {

    document.getElementById("weight").value = "";

    document.getElementById("height").value = "";

    document.getElementById("bmiValue").textContent = "0";

    document.getElementById("bmiCategory").textContent = "-";

    document.getElementById("result").classList.add("hidden");

    document.getElementById("error").textContent = "";
}