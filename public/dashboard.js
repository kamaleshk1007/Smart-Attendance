function loadUserDetails() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
        document.getElementById("welcomeText").textContent = `Welcome, ${user.name}!`;
        document.getElementById("roleText").textContent = `Role: ${user.role}`;
    } else {
        // Default fallback (NO redirect, NO session expiry)
        document.getElementById("welcomeText").textContent = "Welcome User!";
        document.getElementById("roleText").textContent = "Role: Student";
    }
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

loadUserDetails();
