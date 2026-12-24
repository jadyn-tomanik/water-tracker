 const DAILY_GOAL = 3000; // Change to 64 if you prefer ounces
const STORAGE_KEY = "water-tracker-data";

function getTodayKey() {
  return new Date().toISOString().slice(0, 10); // e.g., "2026-12-22"
}

function loadState() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  const today = getTodayKey();

  // Automatically start fresh on a new day
  if (!saved || saved.date !== today) {
    return { date: today, entries: [] };
  }
  return saved;
}

let state = loadState();

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

  const total = state.entries.reduce((sum, val) => sum + val, 0);
  const pct = Math.min(100, Math.round((total / DAILY_GOAL) * 100));

  document.getElementById("current-amount").textContent = total;
  document.getElementById("goal-amount").textContent = DAILY_GOAL;
  // Handles the filling of the ring
    const ring = document.getElementById("ring-fill");
    const radius = 66;
    const circumference = 2 * Math.PI * radius;
    ring.style.strokeDasharray = `${circumference}`;
    ring.style.strokeDashoffset = `${circumference * (1 - pct / 100)}`;

  document.getElementById("today-date").textContent = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric"
  });
}

document.querySelectorAll(".dock-item[data-add]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".dock-item").forEach((el) => el.classList.remove("is-featured"));
    btn.classList.add("is-featured");

    const amount = Number(btn.getAttribute("data-add"));
    state.entries.push(amount);
    saveAndRender();
  });
});


document.getElementById("undo-btn").addEventListener("click", () => {
  state.entries.pop();
  saveAndRender();
});

document.getElementById("reset-btn").addEventListener("click", () => {
  state.entries = [];
  saveAndRender();
});

saveAndRender();



// if ("serviceWorker" in navigator) {
//   window.addEventListener("load", () => {
//     navigator.serviceWorker.register("./sw.js");
//   });
// }
