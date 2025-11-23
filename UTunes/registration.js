// Helper function to display messages
function displayMessage(id, text) {
    document.getElementById('message').innerText = '';
    document.getElementById('error').innerText = '';
    document.getElementById(id).innerText = text;
}

// Helper function to toggle visibility of forms
function toggleForm(showId) {
    document.querySelectorAll('.form-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(showId).classList.add('active');
    displayMessage('message', ''); // Clear messages on form switch
}

// --- Registration Logic ---
function registerUser() {
    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;
    const confirmPassword = document.getElementById('reg-confirm-password').value;

    let users = JSON.parse(localStorage.getItem('users')) || {};

    if (!username || !password || !confirmPassword) {
        displayMessage('error', 'Please fill in all fields.');
        return;
    }

    if (users[username]) {
        displayMessage('error', 'Username already exists!');
        return;
    }

    if (password !== confirmPassword) {
        displayMessage('error', 'Passwords do not match!');
        return;
    }

    // Store user in localStorage (password not hashed for demo)
    users[username] = password;
    localStorage.setItem('users', JSON.stringify(users));

    displayMessage('message', 'Registration successful! You can now log in.');

    // Clear form fields
    document.getElementById('reg-username').value = '';
    document.getElementById('reg-password').value = '';
    document.getElementById('reg-confirm-password').value = '';

    // Switch to login form
    toggleForm('login-section');
}

// --- Login Logic (Redirect to homepage.html) ---
function loginUser() {
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    let users = JSON.parse(localStorage.getItem('users')) || {};

    if (users[username] && users[username] === password) {
        // Optional: save logged-in user
        localStorage.setItem('loggedInUser', username);

        // Redirect to homepage
        window.location.href = "index.html";  
        return;
    } else {
        displayMessage('error', 'Invalid username or password.');
    }
}

// --- Logout Logic ---
function logoutUser() {
    localStorage.removeItem('loggedInUser');
    displayMessage('message', 'You have been logged out.');
    toggleForm('login-section');

    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
}
