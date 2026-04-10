let students = [];
let form = document.getElementById('student_form');
let txt_table = document.getElementById('table_body');
let txt_total_students = document.getElementById('txt_total_students');
let txt_approved = document.getElementById('txt_approved');
let txt_failed = document.getElementById('txt_failed');
let txt_remedial = document.getElementById('txt_remedial');
let txt_average = document.getElementById('txt_average');
let txt_course_status = document.getElementById('txt_course_status');

let txt_name = document.getElementById('txt_name');

txt_name.addEventListener('input', function () {
    txt_name.setCustomValidity("");
});

form.addEventListener('submit', function (event) {
    event.preventDefault();
    
    let txt_name = document.getElementById('txt_name');
    let txt_grade = document.getElementById('txt_grade');
    txt_name.setCustomValidity("");

    if (checkDuplicateStudent(txt_name.value)) {
        txt_name.setCustomValidity("Ya existe un estudiante con ese nombre.");
        txt_name.reportValidity();
        txt_name.focus();
        return;
    }

    let student = {
        name: txt_name.value,
        grade: parseFloat(txt_grade.value),
        status: calculateStatus(parseFloat(txt_grade.value))
    };

    students.push(student);
    addTableRow(student);
    updateStatistics();
    
    form.reset();
});

function checkDuplicateStudent(studentName) {
    let exists = false;
    studentName = studentName.trim().toLowerCase();

    students.forEach(student => {
        if (studentName === student.name.trim().toLowerCase()) {
            exists = true;
        }
    });

    return exists;
}

function calculateStatus(grade) {
    if (grade <= 4) {
        return 'Reprobado';
    } else if (grade > 4 && grade <= 6) {
        return 'Supletorio';
    } else {
        return 'Aprobado';
    }
}

function addTableRow(student) {
    let row = document.createElement('tr');
    row.classList.add('table-primary');
    
    let col_name = document.createElement('td');
    let col_grade = document.createElement('td');
    let col_status = document.createElement('td');
    
    col_name.textContent = student.name;
    col_grade.textContent = student.grade;
    col_status.textContent = student.status;
    
    row.appendChild(col_name);
    row.appendChild(col_grade);
    row.appendChild(col_status);
    
    txt_table.appendChild(row);
}

function updateStatistics() {
    let approved = 0;
    let remedial = 0;
    let failed = 0;
    let total_grade = 0;

    students.forEach(function(student) {
        switch(calculateStatus(student.grade)) {
            case 'Reprobado':
                failed++;
                break;
            case 'Supletorio':
                remedial++;
                break;
            case 'Aprobado':
                approved++;
                break;
        }
        total_grade += student.grade;
    });

    let average = total_grade / students.length;
    
    txt_total_students.innerHTML = students.length;
    txt_approved.innerHTML = approved;
    txt_failed.innerHTML = failed;
    txt_remedial.innerHTML = remedial;
    txt_average.innerHTML = average.toFixed(2);
    txt_course_status.innerHTML = average < 7 ? 'En riesgo' : 'Aprobado';
}