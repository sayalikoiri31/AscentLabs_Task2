
const totalInput = document.getElementById("total");
const attendedInput = document.getElementById("attended");
const calculateButton = document.getElementById("calculate");

const error = document.getElementById("error");
const result = document.getElementById("result");
const percentage = document.getElementById("percentage");
const status = document.getElementById("status");
const advice = document.getElementById("advice");

calculateButton.addEventListener("click", function () {

    const total = Number(totalInput.value);
    const attended = Number(attendedInput.value);

    error.textContent = "";
    result.hidden = true;

    if (
        totalInput.value.trim() === "" ||
        attendedInput.value.trim() === "" ||
        !Number.isInteger(total) ||
        !Number.isInteger(attended) ||
        total <= 0 ||
        attended < 0
    ) {
        error.textContent = "Please enter valid whole numbers.";
        return;
    }

    if (attended > total) {
        error.textContent =
            "Attended classes cannot exceed total classes.";
        return;
    }

    const attendance = (attended / total) * 100;

    percentage.textContent = attendance.toFixed(2) + "%";

    if (attendance >= 75) {
        status.textContent = "Great! You are meeting the 75% rule.";

        const bunkable = Math.floor((attended / 0.75) - total);

        advice.textContent =
            "You can miss up to " + Math.max(0, bunkable) +
            " more classes while staying at or above 75%.";
    } else {
        status.textContent =
            "Your attendance is below 75%.";

        const required = Math.ceil((0.75 * total - attended) / 0.25);

        advice.textContent =
            "You need to attend " + required +
            " consecutive classes to reach 75%.";
    }

    result.hidden = false;
});
