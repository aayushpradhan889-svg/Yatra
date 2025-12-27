// Template for the Role Selection Screen
function showLogin() {
    const authBox = document.getElementById('auth-box');
    authBox.innerHTML = `
        <div class="auth-header">
            <h1 class="brand-name">Yatra <span>Sathi</span></h1>
            <div class="auth-image-container">
                <img src="logo.png" alt="Logo" class="auth-img">
            </div>
            <p>Welcome back! Please select your role.</p>
        </div>

        <div class="role-selection-grid">
            <div class="role-card" onclick="showLoginForm('Emergency Services')">
                <div class="role-icon">🚨</div>
                <span>Emergency</span>
            </div>
            <div class="role-card" onclick="showLoginForm('Local Vendor')">
                <div class="role-icon">🏪</div>
                <span>Vendors</span>
            </div>
            <div class="role-card" onclick="showLoginForm('Tourist / Citizen')">
                <div class="role-icon">🗺️</div>
                <span>Tourist/People</span>
            </div>
            <div class="role-card" onclick="showLoginForm('Administrator')">
                <div class="role-icon">🛡️</div>
                <span>Admin</span>
            </div>
        </div>

        <div class="auth-footer">
            Don't have an account? 
            <span class="link-text" onclick="showRegister()">Create one here</span>
        </div>
    `;
}

// Template for the Login Form (After selecting a role)
function showLoginForm(roleName) {
    const authBox = document.getElementById('auth-box');
    authBox.innerHTML = `
        <div class="auth-header">
            <span class="back-arrow" onclick="showLogin()">← Back</span>
            <h1 class="brand-name">Yatra <span>Sathi</span></h1>
            <div class="auth-image-container">
                <img src="logo.png" alt="Logo" class="auth-img">
            </div>
            <p>Logging in as <strong>${roleName}</strong></p>
        </div>
        <form class="auth-form" onsubmit="handleLogin(event)">
            <input type="email" placeholder="${roleName} Email" required>
            <input type="password" placeholder="Password" required>
            <button type="submit" class="main-btn">Login</button>
        </form>
    `;
}

// Template for the Registration Form
function showRegister() {
    const authBox = document.getElementById('auth-box');
    authBox.innerHTML = `
        <div class="auth-header">
            <span class="back-arrow" onclick="showLogin()">← Back</span>
            <h1 class="brand-name">Yatra <span>Sathi</span></h1>
            <div class="auth-image-container">
                <img src="logo.png" alt="Logo" class="auth-img">
            </div>
            <p>Join the Biratnagar Community</p>
        </div>
        <form class="auth-form" onsubmit="handleLogin(event)">
            <input type="text" placeholder="Full Name" required>
            <div class="form-row">
                <input type="text" placeholder="Blood Group">
                <input type="date">
            </div>
            <input type="tel" placeholder="Contact Number">
            <input type="email" placeholder="Email Address" required>
            <input type="password" placeholder="Password" required>
            <button type="submit" class="main-btn">Create Account</button>
        </form>
    `;
}

function handleLogin(e) { e.preventDefault(); window.location.href = "main.html"; }

window.onload = showLogin;