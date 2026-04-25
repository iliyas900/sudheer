// app.js - global utilities & session + sample data
function getLoggedInUser() {
    const user = localStorage.getItem('loggedInUser');
    return user ? JSON.parse(user) : null;
}

function setLoggedInUser(user) {
    localStorage.setItem('loggedInUser', JSON.stringify(user));
}

function logoutUser() {
    localStorage.removeItem('loggedInUser');
    window.location.href = "index.html";
}

// Initialize sample data if empty
function initSampleData() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.length === 0) {
        const defaultUsers = [
            { name: "Alex Rivera", email: "alex@example.com", password: "123456" },
            { name: "Jordan Taylor", email: "jordan@example.com", password: "password" }
        ];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
    const incidents = JSON.parse(localStorage.getItem('incidents')) || [];
    if (incidents.length === 0) {
        const sampleIncidents = [
            { id: 1001, type: "Use of Force", description: "Excessive force during traffic stop", location: "Downtown", date: "2025-02-10", anonymous: false, userId: "alex@example.com", userName: "Alex Rivera", timestamp: new Date().toISOString() },
            { id: 1002, type: "Harassment", description: "Verbal harassment", location: "Northside", date: "2025-02-15", anonymous: true, userId: "jordan@example.com", userName: "Anonymous", timestamp: new Date().toISOString() }
        ];
        localStorage.setItem('incidents', JSON.stringify(sampleIncidents));
    }
}

// Render dynamic navbar based on login state
function renderNavbar() {
    const user = getLoggedInUser();
    const navContainer = document.getElementById('navbar-container');
    if (!navContainer) return;
    let navHTML = `<nav class="navbar"><div class="container nav-container"><div class="logo"><i class="fas fa-shield-haltered"></i> Police Reform</div><div class="nav-links">`;
    navHTML += `<a href="index.html">Home</a><a href="about.html">About</a><a href="report.html">Report</a><a href="dashboard.html">Dashboard</a>`;
    if (user) {
        navHTML += `<span class="user-greeting"><i class="fas fa-user"></i> ${user.name}</span>`;
        navHTML += `<button id="logoutBtnNav" class="btn-logout"><i class="fas fa-sign-out-alt"></i> Logout</button>`;
    } else {
        navHTML += `<a href="login.html">Login</a><a href="register.html">Register</a>`;
    }
    navHTML += `</div></div></nav>`;
    navContainer.innerHTML = navHTML;
    const logoutBtn = document.getElementById('logoutBtnNav');
    if (logoutBtn) logoutBtn.addEventListener('click', (e) => { e.preventDefault(); logoutUser(); });
    // set active link
    const current = window.location.pathname.split("/").pop();
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === current) link.classList.add('active');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initSampleData();
    renderNavbar();
});