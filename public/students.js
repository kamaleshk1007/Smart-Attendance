async function loadStudents() {
    const response = await fetch("http://localhost:5000/api/auth/users");
    const users = await response.json();

    const tbody = document.querySelector("#studentsTable tbody");
    tbody.innerHTML = "";

    users.forEach((u) => {
        const row = `
        <tr>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${u.role}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

function goBack() {
    window.location.href = "admin.html";
}

loadStudents();
