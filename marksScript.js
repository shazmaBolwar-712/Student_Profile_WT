function printMarksheet() {
        window.print();
    }

    function downloadMarksheet() {
        const element = document.createElement('a');
        const content = document.getElementById('marksCard').outerHTML;
        const file = new Blob([content], { type: 'text/html' });
        element.href = URL.createObjectURL(file);
        element.download = "Marksheet.html";
        element.click();
    }

    const gradePoints = {
        "A+": 10,
        "A": 9,
        "B+": 8,
        "B": 7,
        "C": 6,
        "D": 5,
        "F": 0
    };

    function calculateSGPA() {
        const grades = ["A+", "A", "A", "A+", "B+"];
        const totalCredits = grades.length;
        let totalGradePoints = 0;

        grades.forEach(grade => {
            totalGradePoints += gradePoints[grade];
        });

        const sgpa = (totalGradePoints / totalCredits).toFixed(2);
        return parseFloat(sgpa);
    }

    function calculateCGPA() {
        const sgpas = [8.5, 8.7, calculateSGPA()];
        const validSgpas = sgpas.filter(sgpa => !isNaN(sgpa));
        if (validSgpas.length === 0) return 0;
        const totalSGPA = validSgpas.reduce((sum, curr) => sum + curr, 0);
        const cgpa = (totalSGPA / validSgpas.length).toFixed(2);
        return parseFloat(cgpa);
    }

    function checkPassFail() {
        const minMarks = 35;
        const obtainedMarks = [90, 85, 88, 92, 80];

        let isPass = obtainedMarks.every(mark => mark >= minMarks);
        return isPass ? "Pass" : "Fail";
    }

    document.getElementById('sgpa').innerText = calculateSGPA();
    document.getElementById('cgpa').innerText = calculateCGPA();
    document.getElementById('passStatus').innerText = `Status: ${checkPassFail()}`;

    const studentData = JSON.parse(localStorage.getItem('studentData'));
    if (studentData) {
        document.getElementById('studentName').innerText = studentData.name;
        document.getElementById('rollNo').innerText = studentData.registration;
        document.getElementById('courseName').innerText = studentData.course;
        document.getElementById('sem').innerText = studentData.sem; 
        document.getElementById('year').innerText = studentData.year; 
    }