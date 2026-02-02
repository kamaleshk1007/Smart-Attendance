// public/js/charts.js
let attendanceChartObj = null;
let resultChartObj = null;
let analysisChartObj = null;

document.addEventListener("DOMContentLoaded", () => {
  const attendanceLabels = [
    "01-Jul-2025","02-Jul-2025","03-Jul-2025","04-Jul-2025","05-Jul-2025","06-Jul-2025","07-Jul-2025","08-Jul-2025","09-Jul-2025","10-Jul-2025","11-Jul-2025","12-Jul-2025","13-Jul-2025","14-Jul-2025","15-Jul-2025",
    "01-Aug-2025","02-Aug-2025","03-Aug-2025","04-Aug-2025","05-Aug-2025","06-Aug-2025","07-Aug-2025","08-Aug-2025","09-Aug-2025","10-Aug-2025","11-Aug-2025","12-Aug-2025","13-Aug-2025","14-Aug-2025","15-Aug-2025"
  ];

  const attendancePresent = [
    1,1,0,1,1,1,0,1,1,1,1,1,0,1,1,
    1,0,1,1,0,1,1,1,1,1,1,1,1,1,1
  ];

  const cumulative = [];
  let runningSum = 0;
  for (let i = 0; i < attendancePresent.length; i++) {
    runningSum += attendancePresent[i];
    const pct = (runningSum / (i + 1)) * 100;
    cumulative.push(Math.round(pct * 10) / 10);
  }

  const attCanvas = document.getElementById("attendanceChart");
  if (attCanvas) {
    const ctx = attCanvas.getContext("2d");
    attendanceChartObj = new Chart(ctx, {
      type: "line",
      data: {
        labels: attendanceLabels,
        datasets: [{
          label: "Cumulative Attendance (%)",
          data: cumulative,
          borderColor: "#1e88e5",
          backgroundColor: "rgba(30,136,229,0.12)",
          tension: 0.25,
          fill: true,
          pointRadius: 3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { title: { display: true, text: "Attendance trend (cumulative %)" } },
        scales: { y: { min: 50, max: 100, title: { display: true, text: "Percent" } } }
      }
    });
  }

  const modelLabels = ["Model 1", "Model 2", "Model 3"];
  const subjects = ["Data Structures","Java","Maths","Data Analytics","Digital Logic"];
  const dataBySubject = {
    "Data Structures": [72,78,81],
    "Java": [70,75,80],
    "Maths": [67,74,79],
    "Data Analytics": [73,77,83],
    "Digital Logic": [68,72,85]
  };

  const colorPalette = ["#e53935","#43a047","#f57c00","#8e24aa","#6d4c41"];
  const resultDatasets = subjects.map((subj, idx) => ({
    label: subj,
    data: dataBySubject[subj],
    borderColor: colorPalette[idx % colorPalette.length],
    backgroundColor: "transparent",
    tension: 0.25,
    fill: false,
    pointRadius: 4
  }));

  const resCanvas = document.getElementById("resultChart");
  if (resCanvas) {
    const ctx2 = resCanvas.getContext("2d");
    resultChartObj = new Chart(ctx2, {
      type: "line",
      data: { labels: modelLabels, datasets: resultDatasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { title: { display: true, text: "Subject-wise Marks across 3 Model Exams" } },
        scales: { y: { min: 60, max: 100, title: { display: true, text: "Marks" } } }
      }
    });
  }

  const totalPresent = attendancePresent.reduce((a,b) => a + b, 0);
  const avgAttendance = Math.round((totalPresent / attendancePresent.length) * 10) / 10;

  let marksSum = 0;
  let marksCount = 0;
  subjects.forEach(s => {
    dataBySubject[s].forEach(m => { marksSum += m; marksCount++; });
  });
  const avgMarks = Math.round((marksSum / marksCount) * 10) / 10;

  const analysisCanvas = document.getElementById("analysisChart");
  if (analysisCanvas) {
    const ctx3 = analysisCanvas.getContext("2d");
    analysisChartObj = new Chart(ctx3, {
      type: "bar",
      data: {
        labels: ["Average Attendance (%)","Average Marks"],
        datasets: [{
          label: "Overall",
          data: [avgAttendance, avgMarks],
          backgroundColor: ["#1e88e5","#43a047"]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { title: { display: true, text: "Overall analysis (attendance vs marks)" } },
        scales: { y: { min: 0, max: 100 } }
      }
    });
  }
});

window.resizeCharts = function() {
  try {
    if (attendanceChartObj) { attendanceChartObj.resize(); attendanceChartObj.update(); }
    if (resultChartObj) { resultChartObj.resize(); resultChartObj.update(); }
    if (analysisChartObj) { analysisChartObj.resize(); analysisChartObj.update(); }
  } catch (e) {
    // silent
  }
};
