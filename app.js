function grading() {
    let Sname = document.querySelector("#Sname").value;
    let fname = document.querySelector("#fname").value;
    let Rollno = document.querySelector("#Roll-no").value;
    let clas = document.querySelector("#class").value;
    let english = +document.querySelector("#english").value;
    let urdu = +document.querySelector("#urdu").value;
    let math = +document.querySelector("#math").value;
    let physics = +document.querySelector("#physics").value;
    let Islamic = +document.querySelector("#Islamic").value;
    let computer = +document.querySelector("#computer").value;
    let total = urdu + math + physics + computer + english + Islamic;
    let percentage = (total / 600) * 100;
    let grade;

    if (percentage >= 80) {
        grade = "A-one";
    } else if (percentage >= 69) {
        grade = "A";
    } else if (percentage >= 59) {
        grade = "B";
    } else if (percentage >= 49) {
        grade = "C";
    } else if (percentage >= 39) {
        grade = "D";
    } else {
        grade = "Fail";
    }

    if (
        Sname !== "" &&
        fname !== "" &&
        Rollno !== "" &&
        clas !== "" &&
        english !== "" &&
        urdu !== "" &&
        math !== "" &&
        physics !== "" &&
        Islamic !== "" &&
        computer !== "" &&
        total !== "" &&
        !isNaN(percentage) &&
        grade !== ""
    ) {
        // Hide input form
        document.querySelector('.input-form').style.display = 'none';
        // Show output
        document.querySelector('.output-section').style.display = 'block';

        // Display values
        document.getElementById("outputSname").textContent = Sname;
        document.getElementById("outputFname").textContent = fname;
        document.getElementById("outputRollno").textContent = Rollno;
        document.getElementById("outputClass").textContent = clas;
        document.getElementById("outputEnglish").textContent = english;
        document.getElementById("outputUrdu").textContent = urdu;
        document.getElementById("outputMath").textContent = math;
        document.getElementById("outputPhysics").textContent = physics;
        document.getElementById("outputIslamic").textContent = Islamic;
        document.getElementById("outputComputer").textContent = computer;
        document.getElementById("outputTotal").textContent = total;
        document.getElementById("outputPercentage").textContent = percentage.toFixed(2);
        document.getElementById("outputGrade").textContent = grade;
    } else {
        alert("Please fill in all the fields.");
    }
}

function printMarksheet() {
    window.print();
}