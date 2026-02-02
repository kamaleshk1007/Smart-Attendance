const token = localStorage.getItem("token");
console.log("Heyyy Redwings! Frontend JS loaded!");
async function loadEvents() {
    const response = await fetch("http://localhost:5000/api/events");
    const events = await response.json();

    const container = document.getElementById("eventList");
    container.innerHTML = "";

    events.forEach(event => {
        const div = document.createElement("div");
        div.classList.add("event-card");
        div.innerHTML = `
            <p><strong>${event.title}</strong></p>
            <p>${event.date}</p>
        `;
        container.appendChild(div);
    });
}

async function addEvent() {
    const title = document.getElementById("eventTitle").value;
    const date = document.getElementById("eventDate").value;

    if (!title || !date) {
        alert("Fill all fields!");
        return;
    }

    await fetch("http://localhost:5000/api/events", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": token
        },
        body: JSON.stringify({ title, date })
    });

    alert("Event Added Successfully!");
    loadEvents();
}

function goBack() {
    window.location.href = "dashboard.html";
}

loadEvents();
