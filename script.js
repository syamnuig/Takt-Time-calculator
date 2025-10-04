const els = {
  mode: document.getElementById("mode"),
  workHours: document.getElementById("workHours"),
  breakMinutes: document.getElementById("breakMinutes"),
  workDays: document.getElementById("workDays"),
  weeklyDemand: document.getElementById("weeklyDemand"),
  batchTime: document.getElementById("batchTime"),
  batchUnits: document.getElementById("batchUnits"),

  calculateBtn: document.getElementById("calculateBtn"),
  resetBtn: document.getElementById("resetBtn"),

  taktTime: document.getElementById("taktTime"),
  taktInterpretation: document.getElementById("taktInterpretation"),
  error: document.getElementById("error"),

  weeklyInputs: document.getElementById("weeklyInputs"),
  batchInputs: document.getElementById("batchInputs"),
};

function updateMode() {
  const mode = els.mode.value;
  els.weeklyInputs.style.display = mode === "weekly" ? "block" : "none";
  els.batchInputs.style.display = mode === "batch" ? "block" : "none";
}

function validateInputs() {
  els.error.style.display = "none";
  const mode = els.mode.value;
  const msgs = [];

  if (mode === "weekly") {
    if (isNaN(els.workHours.value) || els.workHours.value <= 0)
      msgs.push("Working hours must be positive.");
    if (isNaN(els.breakMinutes.value) || els.breakMinutes.value < 0)
      msgs.push("Break time must be zero or positive.");
    if (isNaN(els.workDays.value) || els.workDays.value <= 0)
      msgs.push("Working days must be positive.");
    if (isNaN(els.weeklyDemand.value) || els.weeklyDemand.value <= 0)
      msgs.push("Weekly demand must be positive.");
  } else {
    if (isNaN(els.batchTime.value) || els.batchTime.value <= 0)
      msgs.push("Batch time must be positive.");
    if (isNaN(els.batchUnits.value) || els.batchUnits.value <= 0)
      msgs.push("Batch units must be positive.");
  }

  if (msgs.length) {
    els.error.textContent = msgs.join(" ");
    els.error.style.display = "block";
    return false;
  }

  return true;
}

function calculateTaktTime() {
  if (!validateInputs()) return;

  const mode = els.mode.value;
  let takt = 0;
  let interpretation = "—";

  if (mode === "weekly") {
    const netMinutesPerDay = parseFloat(els.workHours.value) * 60 - parseFloat(els.breakMinutes.value);
    const totalMinutes = netMinutesPerDay * parseInt(els.workDays.value);
    const demand = parseInt(els.weeklyDemand.value);
    takt = totalMinutes / demand;
    interpretation = `You must produce one unit every ${takt.toFixed(2)} minutes to meet weekly demand.`;
  } else {
    const totalTime = parseFloat(els.batchTime.value);
    const units = parseInt(els.batchUnits.value);
    takt = totalTime / units;
    interpretation = `You must produce one unit every ${takt.toFixed(2)} minutes to complete the batch on time.`;
  }

  els.taktTime.textContent = takt.toFixed(2) + " min/unit";
  els.taktInterpretation.textContent = interpretation;
}

els.calculateBtn.addEventListener("click", calculateTaktTime);
els.resetBtn.addEventListener("click", () => {
  els.workHours.value = 8;
  els.breakMinutes.value = 60;
  els.workDays.value = 5;
  els.weeklyDemand.value = 1000;
  els.batchTime.value = 480;
  els.batchUnits.value = 120;
  els.taktTime.textContent = "—";
  els.taktInterpretation.textContent = "—";
  els.error.style.display = "none";
});

els.mode.addEventListener("change", updateMode);
updateMode();