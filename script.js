const splash = document.getElementById("splash");
const calculator = document.querySelector(".calculator");
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const clickSound = document.getElementById("clickSound");

/* SETTINGS */
const settingsBtn = document.getElementById("settingsBtn");
const settingsPanel = document.getElementById("settings");
const soundToggle = document.getElementById("soundToggle");
const themeToggle = document.getElementById("themeToggle");

/* HISTORY */
const historyBtn = document.getElementById("historyBtn");
const historyPanel = document.getElementById("historyPanel");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");

let memory = 0;
let history = [];
let soundEnabled = true;
let fractionMode = false;
let angleMode = localStorage.getItem("angleMode") || "DEG";

/* SPLASH */
setTimeout(() => {
  splash.classList.add("hidden");
  calculator.classList.remove("hidden");
}, 4000);

/* SOUND */
function playSound() {
  if (!soundEnabled) return;
  clickSound.currentTime = 0;
  clickSound.play();
}

/* UTILS */
const toRad = v => angleMode === "DEG" ? v * Math.PI / 180 : v;
const toDeg = r => r * 180 / Math.PI;

/* BUTTON LOGIC */
buttons.forEach(btn => {
  btn.onclick = () => {
    const v = btn.textContent;
    playSound();

    if (v === "C") return display.value = "";

    if (v === "=") {
      try {
        let exp = display.value;
        let res = eval(exp || 0);
        display.value = res;
        history.unshift(`${exp} = ${res}`);
        renderHistory();
      } catch {
        display.value = "Error";
      }
      return;
    }

    if (v === "sin") return display.value = Math.sin(toRad(+display.value)).toFixed(6);
    if (v === "cos") return display.value = Math.cos(toRad(+display.value)).toFixed(6);
    if (v === "tan") return display.value = Math.tan(toRad(+display.value)).toFixed(6);

    if (v === "sin⁻¹") return display.value = toDeg(Math.asin(+display.value)).toFixed(6);
    if (v === "cos⁻¹") return display.value = toDeg(Math.acos(+display.value)).toFixed(6);
    if (v === "tan⁻¹") return display.value = toDeg(Math.atan(+display.value)).toFixed(6);

    if (v === "log") return display.value = Math.log10(+display.value).toFixed(6);
    if (v === "ln") return display.value = Math.log(+display.value).toFixed(6);
    if (v === "eˣ") return display.value = Math.exp(+display.value).toFixed(6);

    if (v === "√") return display.value = Math.sqrt(+display.value);

    display.value += v;
  };
});

/* TOGGLES */
document.getElementById("angleMode").onclick = e => {
  angleMode = angleMode === "DEG" ? "RAD" : "DEG";
  e.target.textContent = angleMode;
  localStorage.setItem("angleMode", angleMode);
};

document.getElementById("fractionMode").onclick = e => {
  fractionMode = !fractionMode;
  e.target.textContent = fractionMode ? "FRAC" : "DEC";
};

settingsBtn.onclick = () => settingsPanel.classList.toggle("hidden");
historyBtn.onclick = () => historyPanel.classList.toggle("hidden");

soundToggle.onchange = e => soundEnabled = e.target.checked;
themeToggle.onchange = e => document.body.className = e.target.checked ? "light" : "dark";

clearHistoryBtn.onclick = () => {
  history = [];
  renderHistory();
};

function renderHistory() {
  historyList.innerHTML = "";
  history.forEach(h => {
    const li = document.createElement("li");
    li.textContent = h;
    li.onclick = () => display.value = h.split(" = ")[1];
    historyList.appendChild(li);
  });
}
