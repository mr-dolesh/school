let totalPoints = 0;

function addPoints(value) {
    totalPoints += value;
    document.getElementById("points").innerText = totalPoints;
    updateLevel();
}

function updateLevel() {
    let level = "Beginner";

    if (totalPoints >= 100) {
        level = "Excellent";
    } else if (totalPoints >= 60) {
        level = "Good";
    } else if (totalPoints >= 30) {
        level = "Average";
    }

    document.getElementById("level").innerText = level;
}
