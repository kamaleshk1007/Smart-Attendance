async function loadAttendance() {
    const token = localStorage.getItem("token");
    if (!token) {
        alert("Login again!");
        return window.location.href = "login.html";
    }

    const response = await fetch("http://localhost:5000/api/attendance/status", {
        headers: { "Authorization": token }
    });

    const data = await response.json();

    document.getElementById("studentName").textContent = data.user.name;
    
    if (data.status)
        document.getElementById("attendanceStatus").textContent = `Today: ${data.status}`;
    else
        document.getElementById("attendanceStatus").textContent = "Not Marked Today ⚠";
}

async function markAttendance(status) {
    const token = localStorage.getItem("token");

    await fetch("http://localhost:5000/api/attendance/mark", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": token
        },
        body: JSON.stringify({ status })
    });
    await loadAttendance(); 
}
console.log("Marking for date:", today);
document.getElementById("presentBtn").addEventListener("click", () => markAttendance("Present"));
document.getElementById("absentBtn").addEventListener("click", () => markAttendance("Absent"));
document.getElementById("ondutyBtn").addEventListener("click", () => markAttendance("On Duty"));
function goBack() {
    window.location.href = "dashboard.html";
}
loadAttendance();
