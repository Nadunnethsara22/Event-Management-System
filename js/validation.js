// Email validation function
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

// Phone validation function
function validatePhone(phone) {
    const re = /^[0-9]{10}$/;
    return re.test(phone);
}

// Name validation function
function validateName(name) {
    return name.trim().length >= 3;
}

// Student ID validation function
function validateStudentId(studentId) {
    return studentId.trim().length >= 5;
}

// Password validation function
function validatePassword(password) {
    return password.length >= 6;
}

// Clear all error messages
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-msg');
    errorElements.forEach(element => {
        element.textContent = '';
    });
}

// Display error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Real-time validation for form fields
document.addEventListener('DOMContentLoaded', function() {
    // Email field validation
    const emailField = document.getElementById('email');
    if (emailField) {
        emailField.addEventListener('blur', function() {
            if (!validateEmail(this.value)) {
                showError('emailError', 'Please enter a valid email address');
            } else {
                showError('emailError', '');
            }
        });
    }

    // Contact field validation
    const contactField = document.getElementById('contact');
    if (contactField) {
        contactField.addEventListener('blur', function() {
            if (!validatePhone(this.value)) {
                showError('contactError', 'Please enter a valid 10-digit phone number');
            } else {
                showError('contactError', '');
            }
        });
    }

    // Name field validation
    const nameField = document.getElementById('name');
    if (nameField) {
        nameField.addEventListener('blur', function() {
            if (!validateName(this.value)) {
                showError('nameError', 'Name must be at least 3 characters long');
            } else {
                showError('nameError', '');
            }
        });
    }

    // Student ID validation
    const studentIdField = document.getElementById('studentId');
    if (studentIdField) {
        studentIdField.addEventListener('blur', function() {
            if (!validateStudentId(this.value)) {
                showError('studentIdError', 'Student ID must be at least 5 characters long');
            } else {
                showError('studentIdError', '');
            }
        });
    }

    // Password validation
    const passwordField = document.getElementById('password');
    if (passwordField) {
        passwordField.addEventListener('blur', function() {
            if (!validatePassword(this.value)) {
                showError('passwordError', 'Password must be at least 6 characters long');
            } else {
                showError('passwordError', '');
            }
        });
    }
});