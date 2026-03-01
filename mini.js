let students = [];

function showMenu() {
    return prompt(`
===== STUDENT MANAGEMENT SYSTEM =====
1. Create Student
2. Read All Students
3. Filter Scholarship Candidates (GPA > 8.0)
4. Update Student Profile
5. Delete Student
6. Compliance Verification
7. Academic Statistics
8. Data Normalization (UPPERCASE name)
0. Exit
======================================
Choose an option:
`);
}

function createStudent() {
    let id = prompt("Enter ID:");
    let name = prompt("Enter Name:");
    let age = parseInt(prompt("Enter Age:"));
    let gpa = parseFloat(prompt("Enter GPA:"));
    let status = prompt("Enter Status (active/inactive):");

    let student = { id, name, age, gpa, status };
    students.push(student);

    alert("Student created successfully!");
}

function readAllStudents() {
    if (students.length === 0) {
        alert("No students available!");
        return;
    }

    let output = "ID | Name | Age | GPA | Status\n";
    output += "-----------------------------------\n";

    for (let s of students) {
        output += `${s.id} | ${s.name} | ${s.age} | ${s.gpa} | ${s.status}\n`;
    }

    console.log(output);
    alert("Check console for student list!");
}

function filterScholarship() {
    let result = students.filter(s => s.gpa > 8.0);

    if (result.length === 0) {
        alert("No scholarship candidates found!");
        return;
    }

    console.log("Scholarship Candidates:");
    console.table(result);
    alert("Check console for scholarship list!");
}

function updateStudent() {
    let id = prompt("Enter ID to update:");
    let student = students.find(s => s.id === id);

    if (!student) {
        alert("Student not found!");
        return;
    }

    student.name = prompt("Enter new name:");
    student.gpa = parseFloat(prompt("Enter new GPA:"));

    alert("Student updated successfully!");
}

function deleteStudent() {
    let id = prompt("Enter ID to delete:");

    let index = students.findIndex(s => s.id === id);

    if (index === -1) {
        alert("Student not found!");
        return;
    }

    students.splice(index, 1);
    alert("Student deleted successfully!");
}

function complianceCheck() {
    let hasMinor = students.some(s => s.age < 18);
    let allActive = students.every(s => s.status === "active");

    alert(`
Has student under 18: ${hasMinor}
All students active: ${allActive}
    `);
}

function academicStatistics() {
    if (students.length === 0) {
        alert("No students available!");
        return;
    }

    let total = students.reduce((sum, s) => sum + s.gpa, 0);
    let average = total / students.length;

    alert("Average GPA: " + average.toFixed(2));
}

function normalizeData() {
    let normalizedList = students.map(s => ({
        ...s,
        name: s.name.toUpperCase()
    }));

    console.table(normalizedList);
    alert("Check console for normalized data!");
}

let choice;
do {
    choice = showMenu();

    switch (choice) {
        case "1":
            createStudent();
            break;
        case "2":
            readAllStudents();
            break;
        case "3":
            filterScholarship();
            break;
        case "4":
            updateStudent();
            break;
        case "5":
            deleteStudent();
            break;
        case "6":
            complianceCheck();
            break;
        case "7":
            academicStatistics();
            break;
        case "8":
            normalizeData();
            break;
        case "0":
            alert("Exiting program...");
            break;
        default:
            alert("Invalid option!");
    }

} while (choice !== "0");