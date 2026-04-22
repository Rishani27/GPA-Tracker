function addSubject() {
    let div = document.createElement("div");
    div.classList.add("subject");

    div.innerHTML = `
        <input placeholder="Subject">
        <select class="grade">
            <option value="4">A</option>
            <option value="3.7">A-</option>
            <option value="3.3">B+</option>
            <option value="3">B</option>
            <option value="2.7">B-</option>
            <option value="2.3">C+</option>
            <option value="2">C</option>
            <option value="1">D</option>
            <option value="0">F</option>
        </select>
        <input class="credit" type="number" placeholder="Credits">
    `;

    document.getElementById("subjects").appendChild(div);
}

// add first row automatically
addSubject();

function calculateGPA() {
    let grades = document.querySelectorAll(".grade");
    let credits = document.querySelectorAll(".credit");

    let totalPoints = 0;
    let totalCredits = 0;

    for (let i = 0; i < grades.length; i++) {
        let g = parseFloat(grades[i].value);
        let c = parseFloat(credits[i].value);

        if (!c) continue;

        totalPoints += g * c;
        totalCredits += c;
    }

    let gpa = totalPoints / totalCredits;

    document.getElementById("result").innerText =
        "Your GPA: " + gpa.toFixed(2);
}