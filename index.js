let passages = [
    "The quick brown fox jumps over the lazy dog.",
    "Clean code always looks like it was written by someone who cares about simplicity, readability, and structure.",
    "Discipline is choosing between what you want right now and what you want most in the long run.",
    "Small daily improvements over time lead to stunning results when you refuse to quit halfway through.",
    "A quiet morning with a warm cup of coffee and zero distractions is the best way to solve hard problems.",
    "Every expert developer was once a beginner who spent hours debugging a single missing semicolon."
];


let selectedDuration = 15;
let timeLeft = 15;
let timer = null;


function setDuration(seconds) {
    selectedDuration = seconds;

    document.getElementById("time-15").classList.remove("active");
    document.getElementById("time-30").classList.remove("active");
    document.getElementById("time-60").classList.remove("active");

    document.getElementById("time-" + seconds).classList.add("active");

    document.getElementById("time").innerText = selectedDuration();
}
