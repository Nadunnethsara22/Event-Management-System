// Check if user is logged in
function checkLogin() {
    // This would typically check session/cookie
    // For demo purposes, returning false
    return false;
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Show loading message
function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = '<p class="loading">Loading...</p>';
    }
}

// Hide loading message
function hideLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const loadingElement = element.querySelector('.loading');
        if (loadingElement) {
            loadingElement.remove();
        }
    }
}

// Display success message
function showSuccessMessage(message, elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = `<div class="success">${message}</div>`;
        setTimeout(() => {
            element.innerHTML = '';
        }, 5000);
    }
}

// Display error message
function showErrorMessage(message, elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = `<div class="error">${message}</div>`;
        setTimeout(() => {
            element.innerHTML = '';
        }, 5000);
    }
}

// Confirm action
function confirmAction(message) {
    return confirm(message);
}

// Redirect to page
function redirectTo(url, delay = 0) {
    setTimeout(() => {
        window.location.href = url;
    }, delay);
}

// Get URL parameter
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// Sanitize HTML to prevent XSS
function sanitizeHTML(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
}

// Mobile menu toggle (if needed)
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// Smooth scroll to section
function smoothScroll(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
    }
}

// Initialize tooltips or other UI elements
document.addEventListener('DOMContentLoaded', function() {
    // Add any initialization code here
    console.log('Student Event Management System loaded successfully');
});