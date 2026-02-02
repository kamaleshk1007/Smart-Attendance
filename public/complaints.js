async function submitComplaint() {
    const user = JSON.parse(localStorage.getItem("user"));
    const text = document.getElementById("complaintInput").value;

    if (!text.trim()) {
        alert("Write something!");
        return;
    }

    const res = await fetch("http://localhost:5000/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentName: user.name, complaintText: text })
    });

    const data = await res.json();
    alert(data.message);
    loadComplaints();
}

async function loadComplaints() {
    const res = await fetch("http://localhost:5000/api/complaints");
    const complaints = await res.json();

    const list = document.getElementById("complaintList");
    list.innerHTML = "";

    complaints.forEach(c => {
        const li = document.createElement("li");
        li.textContent = `${c.studentName} - ${c.complaintText} (${c.status})`;
        list.appendChild(li);
    });
}

function goBack() {
    window.location.href = "dashboard.html";
}

loadComplaints();
