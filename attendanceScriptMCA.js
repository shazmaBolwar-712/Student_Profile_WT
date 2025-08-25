function calculateAttendancePercentageMCA() {
            // Select all rows in subject attendance table
            const subjectRows = document.querySelectorAll('#mcaSubjects tr');
            subjectRows.forEach(row => {
                const totalClasses = parseInt(row.querySelector('.total-classes').innerText);
                const totalPresent = parseInt(row.querySelector('.total-present').innerText);
                const percentageCell = row.querySelector('.attendance-percentage');

                if (!isNaN(totalClasses) && !isNaN(totalPresent) && totalClasses > 0) {
                    const attendancePercentage = ((totalPresent / totalClasses) * 100).toFixed(2);
                    percentageCell.innerText = `${attendancePercentage}%`;
                } else {
                    percentageCell.innerText = 'N/A';
                }
            });

            // Select all rows in lab attendance table
            const labRows = document.querySelectorAll('#mcaLabs tr');
            labRows.forEach(row => {
                const totalClasses = parseInt(row.querySelector('.total-classes').innerText);
                const totalPresent = parseInt(row.querySelector('.total-present').innerText);
                const percentageCell = row.querySelector('.attendance-percentage');

                if (!isNaN(totalClasses) && !isNaN(totalPresent) && totalClasses > 0) {
                    const attendancePercentage = ((totalPresent / totalClasses) * 100).toFixed(2);
                    percentageCell.innerText = `${attendancePercentage}%`;
                } else {
                    percentageCell.innerText = 'N/A';
                }
            });
        }

        // Call the function to calculate attendance percentage when the page loads
        window.onload = calculateAttendancePercentageMCA;










        


        const studentData = JSON.parse(localStorage.getItem('studentData'));
    if (studentData) {
        document.getElementById('name').innerText = studentData.name;
        document.getElementById('rollNo').innerText = studentData.registration;
        document.getElementById('course').innerText = studentData.course;
        document.getElementById('sem').innerText = studentData.sem; 
        document.getElementById('section').innerText = studentData.section;
        document.getElementById('batch').innerText = studentData.batch;
         
    }

    function redirectToMarksheet() {
    const selectedCourse = studentData.course;

    if (selectedCourse === 'mca') {
        window.location.href = './marksSheetMCA.html'; 
    } else if (selectedCourse === 'msc') {
        window.location.href = './marksheetMSC.html'; 
    } else {
        alert('Please select a valid course.');
    }
}