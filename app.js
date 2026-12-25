const TEST_COUNT = 50;
const Q_PER_TEST = 90;
const DURATION_SEC = 120 * 60;

let activeTest = null;
let currentIdx = 0;
let answers = {};
let remainingSec = DURATION_SEC;
let timerId = null;

function storageKey(testNum) { return `hp_police_test_${testNum}`; }

function renderSelector() {
  const el = document.getElementById("test-selector");
  const totalTests = Math.floor((window.questionBank?.length || 0) / Q_PER_TEST);
  el.innerHTML = `<h2>Select Mock Test (${totalTests} Available)</h2><div class="test-grid"></div>`;
  const grid = el.querySelector(".test-grid");
  for (let t = 0; t < totalTests; t++) {
    const btn = document.createElement("button");
    btn.textContent = `Test ${t + 1}`;
    btn.onclick = () => startTest(t);
    grid.appendChild(btn);
  }
}

function startTest(testIdx) {
  activeTest = testIdx;
  const saved = JSON.parse(localStorage.getItem(storageKey(testIdx + 1)) || "null");
  answers = saved?.answers || {};
  remainingSec = saved?.remainingSec ?? DURATION_SEC;
  currentIdx = 0;

  document.getElementById("test-selector").classList.add("hidden");
  document.getElementById("result-view").classList.add("hidden");
  document.getElementById("exam-view").classList.remove("hidden");
  renderQuestion();
  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  timerId = setInterval(() => {
    remainingSec--;
    updateTimerLabel();
    persist();
    if (remainingSec <= 0) submitTest(true);
  }, 1000);
}

function updateTimerLabel() {
  const m = String(Math.floor(remainingSec / 60)).padStart(2, "0");
  const s = String(remainingSec % 60).padStart(2, "0");
  document.getElementById("timer").textContent = `${m}:${s}`;
}

function persist() {
  localStorage.setItem(storageKey(activeTest + 1), JSON.stringify({ answers, remainingSec }));
}

function renderQuestion() {
  const start = activeTest * Q_PER_TEST;
  const q = questionBank[start + currentIdx];
  document.getElementById("q-meta").textContent = `Test ${activeTest + 1} · Q${currentIdx + 1}/${Q_PER_TEST} · ${q.subject} (${q.topic})`;
  document.getElementById("q-text").textContent = q.question;

  const opts = document.getElementById("options");
  opts.innerHTML = "";
  q.options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `option-btn ${answers[currentIdx] === i ? "selected" : ""}`;
    b.textContent = `${["A", "B", "C", "D"][i]}. ${opt}`;
    b.onclick = () => { answers[currentIdx] = i; persist(); renderQuestion(); renderPalette(); };
    opts.appendChild(b);
  });
  renderPalette();
}

function renderPalette() {
  const pal = document.getElementById("palette");
  pal.innerHTML = "";
  for (let i = 0; i < Q_PER_TEST; i++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `pal-btn ${answers[i] !== undefined ? "attempted" : ""}`;
    b.textContent = i + 1;
    b.onclick = () => { currentIdx = i; renderQuestion(); };
    pal.appendChild(b);
  }
}

function submitTest(auto = false) {
  if (!auto && !confirm("Submit this mock test for evaluation?")) return;
  clearInterval(timerId);

  const start = activeTest * Q_PER_TEST;
  let correct = 0, incorrect = 0, unattempted = 0, score = 0;
  const review = [];

  for (let i = 0; i < Q_PER_TEST; i++) {
    const q = questionBank[start + i];
    const picked = answers[i];
    if (picked === undefined) {
      unattempted++;
    } else if (picked === q.answer) {
      correct++;
      score += 1;
    } else {
      incorrect++;
      score -= 0.25;
    }
    review.push({ i, q, picked });
  }

  const pct = ((score / Q_PER_TEST) * 100).toFixed(2);
  document.getElementById("exam-view").classList.add("hidden");
  const res = document.getElementById("result-view");
  res.classList.remove("hidden");
  res.innerHTML = `
    <h2>Test ${activeTest + 1} Result</h2>
    <p>Score: <strong>${score}</strong> / ${Q_PER_TEST} (${pct}%)</p>
    <p>Correct: ${correct} | Incorrect: ${incorrect} | Unattempted: ${unattempted}</p>
    <button onclick="renderSelector(); document.getElementById('result-view').classList.add('hidden'); document.getElementById('test-selector').classList.remove('hidden');">Back to All Tests</button>
    <h3>Detailed Review</h3>
    ${review.map(({ i, q, picked }) => `
      <div class="card">
        <strong>Q${i + 1} (${q.subject}):</strong> ${q.question}<br/>
        Your answer: ${picked !== undefined ? q.options[picked] : "Unattempted"} | Correct: ${q.options[q.answer]}<br/>
        <em>${q.explanation}</em>
      </div>
    `).join("")}
  `;
}

document.getElementById("prev-btn").onclick = () => { if (currentIdx > 0) { currentIdx--; renderQuestion(); } };
document.getElementById("next-btn").onclick = () => { if (currentIdx < Q_PER_TEST - 1) { currentIdx++; renderQuestion(); } };
document.getElementById("skip-btn").onclick = () => { currentIdx = (currentIdx + 1) % Q_PER_TEST; renderQuestion(); };
document.getElementById("submit-btn").onclick = () => submitTest(false);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js"));
}

renderSelector();
updateTimerLabel();
