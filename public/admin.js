function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}

// Later we will detect role & redirect only if Admin
