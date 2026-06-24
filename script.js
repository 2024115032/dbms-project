let students = JSON.parse(localStorage.getItem("students")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || {};
function addStudent() {

    let name = document.getElementById("studentName").value;

    if (name === "") {
        alert("Enter student name");
        return;
    }

    students.push(name);

    if (!attendance[name]) {
        attendance[name] = {};
    }

    document.getElementById("studentName").value = "";

 showStudents();
showAttendance();

saveData();
}
function showStudents() {

    let list = document.getElementById("studentList");
    list.innerHTML = "";

    students.forEach(s => {
        list.innerHTML += `<li>${s}</li>`;
    });
}

function showAttendance() {

    let box = document.getElementById("attendanceBox");
    box.innerHTML = "";

    let date = document.getElementById("attDate").value;

    if (!date) {
        box.innerHTML = "Please select a date first";
        return;
    }

    students.forEach(name => {

        box.innerHTML += `
            <div>
                <b>${name}</b>
                <select id="${name}">
                    <option>Present</option>
                    <option>Absent</option>
                </select>
            </div>
        `;
    });
}

document.getElementById("attDate").addEventListener("change", showAttendance);

function saveAttendance() {

    let date = document.getElementById("attDate").value;

    if (!date) {
        alert("Select date first");
        return;
    }

    students.forEach(name => {

        let status = document.getElementById(name).value;

        attendance[name][date] = status;
    });

    showReport();
alert("Attendance Saved!");
saveData();

}

function showReport() {

    let report = document.getElementById("report");
    report.innerHTML = "";

    students.forEach(name => {

        let records = attendance[name];
        let present = 0;
        let total = 0;

        for (let date in records) {
            total++;
            if (records[date] === "Present") {
                present++;
            }
        }

        let percent = total === 0 ? 0 : (present / total) * 100;

        report.innerHTML += `
            <p>
                ${name} → ${present}/${total} → ${percent.toFixed(2)}%
            </p>
        `;
    });
}
function saveData(){
    localStorage.setItem("students", JSON.stringify(students));
    localStorage.setItem("attendance", JSON.stringify(attendance));
}