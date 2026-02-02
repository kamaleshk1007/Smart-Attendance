// public/js/gps.js
const params = new URLSearchParams(location.search);
const sessionId = params.get("session");
const sessionInfo = document.getElementById("sessionInfo");
const result = document.getElementById("result");

if (!sessionId) {
  sessionInfo.innerText = "No session specified. Open link from your teacher.";
  document.getElementById("markBtn").disabled = true;
} else {
  sessionInfo.innerHTML = "Session: <strong>" + sessionId + "</strong>";
}

document.getElementById("markBtn").addEventListener("click", () => {
  const roll = document.getElementById("rollNo").value.trim();
  if (!roll) { result.innerText = "Enter roll no first."; return; }
  if (!navigator.geolocation) { result.innerText = "GPS not supported."; return; }

  result.innerText = "Requesting location...";
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const body = {
      session_id: sessionId,
      roll_no: roll,
      latitude: pos.coords.latitude,
      longitude: pos.coords.longitude
    };
    try {
      const res = await fetch("/api/mark-attendance", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (data.success) {
        result.innerHTML = `<strong style="color:green">Marked: ${data.status}</strong> — distance ${Math.round(data.distance_meters)} m`;
      } else {
        result.innerText = "Error: " + (data.error || "Unknown");
      }
    } catch (e) {
      result.innerText = "Network or server error";
    }
  }, () => {
    result.innerText = "Location failed or denied";
  }, {enableHighAccuracy: true, timeout:10000});
});
