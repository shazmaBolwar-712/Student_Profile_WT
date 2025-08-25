// Email Validation
function validateEmail(email) {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailPattern.test(email);
}

const emailInput = document.getElementById('email');
const form = document.getElementById('student-form');

// Real-time email validation
emailInput.addEventListener('blur', () => {
    const emailValue = emailInput.value;
    const isValid = validateEmail(emailValue);

    if (!isValid) {
        alert('Invalid email format. Please enter a valid email address.');
        emailInput.style.borderColor = 'red';
    } else {
        emailInput.style.borderColor = 'green'; // Change to green if valid
    }
});

emailInput.addEventListener('focus', () => {
    emailInput.style.borderColor = ''; // Reset to default
});

// URL Validation
function validateURL(url) {
    const urlPattern = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/\S*)?$/;
    return urlPattern.test(url);
}

const urlInput = document.getElementById('social-media'); // Replace with your actual URL input ID

// Real-time URL validation
urlInput.addEventListener('blur', () => {
    const urlValue = urlInput.value;
    const isValid = validateURL(urlValue);

    if (!isValid) {
        alert('Invalid URL format. Please enter a valid URL (e.g., http://example.com).');
        urlInput.style.borderColor = 'red';
    } else {
        urlInput.style.borderColor = 'green'; // Change to green if valid
    }
});

// Input Validation for Numbers
function validateInput(event) {
    const input = event.target;
    const value = input.value;
    const regex = /^\d{0,3}(\.\d{0,2})?$/;

    if (!regex.test(value) && value !== "") {
        input.value = value.slice(0, -1);
        input.style.borderColor = 'red'; // Change to red if invalid
    } else {
        input.style.borderColor = 'green'; // Change to green if valid
    }

    const numberValue = parseFloat(value);
    if (input.id === 'tenth-percentage' || input.id === 'twelfth-percentage') {
        if (numberValue < 0 || numberValue > 100) {
            alert('Please enter a percentage between 0 and 100.');
            input.value = '';
            input.style.borderColor = 'red'; // Change to red if invalid
        }
    } else if (input.id === 'ug-cgpa') {
        if (value === '' || (numberValue >= 0 && numberValue <= 10)) {
            if (!/^\d(\.\d{1,2})?$|^10$/.test(value)) {
                alert('Please enter a CGPA between 0 and 10 (e.g., 9.00, 10).');
                input.value = '';
            }
        }
    }
}

// Add event listeners to the inputs
document.getElementById('tenth-percentage').addEventListener('input', validateInput);
document.getElementById('twelfth-percentage').addEventListener('input', validateInput);
document.getElementById('ug-cgpa').addEventListener('input', validateInput);

// Age Validation
document.getElementById('age').addEventListener('input', function() {
    const ageInput = this.value;
    if (ageInput < 0 || ageInput > 120) {
        alert("Please enter a valid age between 0 and 120.");
        this.value = ''; // Clear the input if invalid
    }
});

// Phone Number Restriction
function restrictToDigits(input) {
    input.value = input.value.replace(/[^0-9]/g, ''); // Remove non-digit characters
    if (input.value.length > 10) {
        input.value = input.value.slice(0, 10); // Limit to 10 digits
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const phoneInputs = [
        document.getElementById('mobile'),
        document.getElementById('father-phone'),
        document.getElementById('mother-phone'),
        document.getElementById('emergency-number')
    ];

    phoneInputs.forEach(input => {
        input.addEventListener('input', () => restrictToDigits(input));
    });
});

// Letter Input Restriction
document.addEventListener('DOMContentLoaded', () => {
    const letterFields = [
        'name',
        'father-name',
        'mother-name',
        'emergency-name'
    ];

    letterFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        field.addEventListener('keypress', (event) => {
            const char = event.key;
            if (!/^[A-Za-z\s]+$/.test(char)) {
                event.preventDefault();
            }
        });
    });
});

// Date of Birth Validation
document.getElementById('dob').addEventListener('input', function() {
    const selectedDate = new Date(this.value);
    const today = new Date();
    const minDOB = new Date();
    minDOB.setFullYear(today.getFullYear() - 15);
    today.setHours(0, 0, 0, 0);
    minDOB.setHours(0, 0, 0, 0);

    if (selectedDate > minDOB) {
        alert("You must be at least 15 years old. Please select a valid date of birth.");
        this.value = ''; // Clear the input if invalid
    }
});

// Calculate Age from DOB
document.getElementById('dob').addEventListener('change', function() {
    const dobValue = this.value;
    const dob = new Date(dobValue);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    document.getElementById('age').value = age;
});

// Form Submission
document.getElementById('submit').addEventListener('click', function(event) {
    event.preventDefault(); // Prevent default form submission

    const emailValue = emailInput.value;
    const isValid = validateEmail(emailValue);

    
    const invalidInputs = Array.from(form.querySelectorAll('input[required], select[required], textarea[required]')).filter(input => !input.checkValidity());

    if (invalidInputs.length > 0) {
        // Show alert for each invalid input
        let message = 'Please fill out the following required fields:\n';
        invalidInputs.forEach(input => {
            message += `- ${input.placeholder || input.name || input.id}\n`; // Customize as needed
        });
        alert(message);
        return; // Exit to prevent further actions
    }

    // Proceed with data collection and localStorage
    const studentData = {
        name: document.getElementById('name').value,
        registration: document.getElementById('reg').value,
        batch: document.getElementById('batch').value,
        sem: document.getElementById('sem').value,
        year: document.getElementById('year').value,
        dob: document.getElementById('dob').value,
        address: document.getElementById('address').value,
        socialMedia: document.getElementById('social-media').value,
        motherPhone: document.getElementById('mother-phone').value,
        fatherPhone: document.getElementById('father-phone').value,
        course: document.getElementById('course').value,
        section: document.getElementById('section').value,
        email: emailValue,
        gender: document.querySelector('input[name="gender"]:checked').value,
        bloodGroup: document.getElementById('blood-group').value,
        nationality: document.getElementById('nationality-search').value,
        mobile: document.getElementById('mobile').value,
        age: document.getElementById('age').value,
        tenthPercentage: document.getElementById('tenth-percentage').value,
        twelfthPercentage: document.getElementById('twelfth-percentage').value,
        ugCgpa: document.getElementById('ug-cgpa').value,
        emergencyName: document.getElementById('emergency-name').value,
        emergencyNumber: document.getElementById('emergency-number').value,
        relationship: document.getElementById('relationship').value === 'Other' 
            ? document.getElementById('other-relationship').value 
            : document.getElementById('relationship').value,
        fatherName: document.getElementById('father-name').value,
        motherName: document.getElementById('mother-name').value
    };

    // Save to local storage
    localStorage.setItem('studentData', JSON.stringify(studentData));

  // Redirect to result page
  window.location.href = 'result.html';
});

// Passport Photo Upload
const passportPhotoInput = document.getElementById('passport-photo');

passportPhotoInput.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            localStorage.setItem('passportPhoto', e.target.result);
        };
        reader.readAsDataURL(file); // Convert to Base64
    }
});
