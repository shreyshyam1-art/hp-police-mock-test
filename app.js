const content = document.getElementById("content");

const syllabus = {
  "English": [
    "Tenses",
    "Direct and Indirect Speech",
    "Change of Voice",
    "Correction of Sentences",
    "Articles and Determiners",
    "Parts of Speech"
  ],
  "Hindi": [
    "स्वर और व्यंजन",
    "पर्यायवाची शब्द",
    "विलोमार्थी शब्द",
    "अनेकार्थी शब्द",
    "संज्ञा, सर्वनाम, विशेषण और क्रिया",
    "अव्यय",
    "मुहावरे और लोकोक्तियाँ"
  ],
  "Mathematics": [
    "Percentage",
    "Fractions and Decimals",
    "Mensuration",
    "Profit and Loss",
    "Time and Distance",
    "Triangles",
    "Statistics",
    "Probability"
  ],
  "Reasoning": [
    "Visual Memory",
    "Clocks and Calendars",
    "Number Series",
    "Number Ranking",
    "Arithmetical Reasoning",
    "Alphabet Series",
    "Cubes and Dice",
    "Non-Verbal Series",
    "Analogies",
    "Blood Relations"
  ],
  "General Awareness": [
    "International and National Organizations",
    "Books and Authors",
    "Science: Inventions and Discoveries",
    "Countries and Capitals",
    "Current Affairs",
    "Important Days",
    "Abbreviations",
    "Awards and Honours",
    "Sports",
    "Himachal Geography and Culture",
    "Government Policies and Schemes"
  ]
};

const TOTAL_MOCK_TESTS = 50;
const QUESTIONS_PER_TEST = 90;
const MOCK_DURATION_SECONDS = 120 * 60;

let currentQuestions = [];
let currentIndex = 0;
let userAnswers = [];
let timerInterval = null;
let timeLeft = MOCK_DURATION_SECONDS;
let isMockTest = false;
let quizTitle = "";
let activeStorageKey = null;

function getBank() {
  return typeof questionBank !== "undefined" && Array.isArray(questionBank)
    ? questionBank
    : [];
}

function saveProgress() {
  if (!activeStorageKey) return;
  localStorage.setItem(
    activeStorageKey,
    JSON.stringify({
      currentIndex,
      userAnswers,
      timeLeft
    })
  );
}

function clearProgress() {
  if (!activeStorageKey) return;
  localStorage.removeItem(activeStorageKey);
}

function showMockTests() {
  clearInterval(timerInterval);
  activeStorageKey = null;
  const bank = getBank();

  content.innerHTML = `
    <h2>Full Mock Tests</h2>
    <p>${TOTAL_MOCK_TESTS} Mock Tests | 120 Minutes each | +1 / -0.25 marking</p>
    <p>Loaded questions: ${bank.length} / ${TOTAL_MOCK_TESTS * QUESTIONS_PER_TEST}</p>
    <div class="subjects" id="test-list"></div>
  `;

  const list = document.getElementById("test-list");

  for (let i = 1; i <= TOTAL_MOCK_TESTS; i++) {
    const start = (i - 1) * QUESTIONS_PER_TEST;
    const available = Math.min(
      QUESTIONS_PER_TEST,
      Math.max(0, bank.length - start)
    );

    const button = document.createElement("button");
    button.className = "subject-card";
    button.textContent = available > 0
      ? `Mock Test ${i} (${available} questions)`
      : `Mock Test ${i} (Coming Soon)`;

    button.disabled = available === 0;
    button.onclick = () => startMockTest(i);

    list.appendChild(button);
  }
}

function showSubjects() {
  clearInterval(timerInterval);
  activeStorageKey = null;

  content.innerHTML = `
    <h2>Subject Practice</h2>
    <div class="subjects" id="subject-list"></div>
  `;

  const list = document.getElementById("subject-list");

  Object.keys(syllabus).forEach(subject => {
    const button = document.createElement("button");
    button.className = "subject-card";
    button.textContent = subject;
    button.onclick = () => showTopics(subject);
    list.appendChild(button);
  });
}

function showTopics(subject) {
  clearInterval(timerInterval);
  activeStorageKey = null;

  content.innerHTML = `
    <h2>${subject}</h2>
    <div class="subjects" id="topic-list"></div>
  `;

  const list = document.getElementById("topic-list");

  syllabus[subject].forEach(topic => {
    const button = document.createElement("button");
    button.className = "subject-card";
    button.textContent = topic;
    button.onclick = () => startPractice(subject, topic);
    list.appendChild(button);
  });
}

function startMockTest(testNumber) {
  const bank = getBank();
  const start = (testNumber - 1) * QUESTIONS_PER_TEST;
  currentQuestions = bank.slice(start, start + QUESTIONS_PER_TEST);

  if (currentQuestions.length === 0) {
    alert("Questions for this test are being prepared.");
    return;
  }

  activeStorageKey = `hp_police_mock_${testNumber}`;
  startQuiz(`Mock Test ${testNumber}`, true);
}

function startPractice(subject, topic) {
  const bank = getBank();
  currentQuestions = bank.filter(
    q => q.subject === subject && q.topic === topic
  );

  if (currentQuestions.length === 0) {
    content.innerHTML = `
      <h2>${topic}</h2>
      <p>Questions for this topic are being prepared.</p>
      <button onclick="showTopics('${subject}')">Back</button>
    `;
    return;
  }

  activeStorageKey = null;
  startQuiz(topic, false);
}

function startQuiz(title, mock) {
  clearInterval(timerInterval);

  currentIndex = 0;
  userAnswers = new Array(currentQuestions.length).fill(null);
  timeLeft = MOCK_DURATION_SECONDS;
  isMockTest = mock;
  quizTitle = title;

  if (activeStorageKey) {
    try {
      const saved = JSON.parse(localStorage.getItem(activeStorageKey) || "null");
      if (saved && Array.isArray(saved.userAnswers) && saved.userAnswers.length === currentQuestions.length) {
        userAnswers = saved.userAnswers;
        currentIndex = Math.min(Math.max(0, saved.currentIndex || 0), currentQuestions.length - 1);
        if (typeof saved.timeLeft === "number" && saved.timeLeft > 0) {
          timeLeft = saved.timeLeft;
        }
      }
    } catch (_) {
      // Ignore malformed localStorage entries
    }
  }

  content.innerHTML = `
    <h2>${title}</h2>
    <p id="timer"></p>
    <div id="question-box"></div>
  `;

  if (isMockTest) {
    updateTimer();

    timerInterval = setInterval(() => {
      timeLeft--;
      updateTimer();
      saveProgress();

      if (timeLeft <= 0) {
        showResult();
      }
    }, 1000);
  } else {
    document.getElementById("timer").textContent = "Subject Practice";
  }

  showQuestion();
}

function updateTimer() {
  const timer = document.getElementById("timer");
  if (!timer) return;

  const safeTime = Math.max(0, timeLeft);
  const minutes = Math.floor(safeTime / 60);
  const seconds = safeTime % 60;

  timer.textContent = `Time Left: ${minutes}:${String(seconds).padStart(2, "0")}`;
}

function showQuestion() {
  if (currentIndex >= currentQuestions.length) {
    currentIndex = currentQuestions.length - 1;
  }

  const q = currentQuestions[currentIndex];
  const savedAnswer = userAnswers[currentIndex];
  const answeredCount = userAnswers.filter(a => a !== null).length;
  const unansweredCount = userAnswers.length - answeredCount;

  const box = document.getElementById("question-box");

  box.innerHTML = `
    <p>Question ${currentIndex + 1} of ${currentQuestions.length} · ${q.subject} (${q.topic})</p>
    <p>Answered: ${answeredCount} | Unanswered: ${unansweredCount}</p>

    <h3>${q.question}</h3>

    <div id="options"></div>

    <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:18px;">
      <button id="previous-button" ${currentIndex === 0 ? "disabled" : ""}>Previous</button>
      <button id="skip-button">Skip</button>
      <button id="next-button" ${currentIndex === currentQuestions.length - 1 ? "disabled" : ""}>Next</button>
    </div>

    <button id="finish-button" style="margin-top:15px;">Submit Test</button>

    <div id="question-palette" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(42px, 1fr)); gap:6px; margin-top:16px;"></div>
  `;

  const options = document.getElementById("options");
  const labels = ["A", "B", "C", "D"];

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "subject-card";
    button.style.width = "100%";
    button.style.marginBottom = "8px";
    button.style.textAlign = "left";
    button.textContent = `${labels[index] || index + 1}. ${option}`;

    if (savedAnswer === index) {
      button.style.border = "2px solid #123b67";
      button.style.background = "#e5effb";
    }

    button.onclick = () => {
      userAnswers[currentIndex] = index;
      saveProgress();
      showQuestion();
    };

    options.appendChild(button);
  });

  const palette = document.getElementById("question-palette");
  currentQuestions.forEach((_, idx) => {
    const palBtn = document.createElement("button");
    palBtn.type = "button";
    palBtn.textContent = String(idx + 1);
    palBtn.style.padding = "6px 0";
    palBtn.style.borderRadius = "6px";
    palBtn.style.border = idx === currentIndex ? "2px solid #123b67" : "1px solid #cbd5e1";
    palBtn.style.background = userAnswers[idx] !== null ? "#dcfce7" : "#f8fafc";
    palBtn.style.color = "#0f172a";
    palBtn.onclick = () => {
      currentIndex = idx;
      saveProgress();
      showQuestion();
    };
    palette.appendChild(palBtn);
  });

  document.getElementById("previous-button").onclick = () => {
    if (currentIndex > 0) {
      currentIndex--;
      saveProgress();
      showQuestion();
    }
  };

  document.getElementById("next-button").onclick = () => {
    if (currentIndex < currentQuestions.length - 1) {
      currentIndex++;
      saveProgress();
      showQuestion();
    }
  };

  document.getElementById("skip-button").onclick = () => {
    if (currentIndex < currentQuestions.length - 1) {
      currentIndex++;
      saveProgress();
      showQuestion();
    } else {
      alert("This is the last question. You can submit the test.");
    }
  };

  document.getElementById("finish-button").onclick = () => {
    const unanswered = userAnswers.filter(a => a === null).length;

    if (confirm(
      `Are you sure you want to submit?\nUnanswered questions: ${unanswered}`
    )) {
      showResult();
    }
  };
}

function showResult() {
  clearInterval(timerInterval);
  clearProgress();

  let score = 0;
  let correctCount = 0;
  let wrongCount = 0;

  currentQuestions.forEach((q, index) => {
    const answer = userAnswers[index];
    if (answer === null) return;

    if (answer === q.answer) {
      score += 1;
      correctCount++;
    } else {
      score -= 0.25;
      wrongCount++;
    }
  });

  const unanswered = currentQuestions.length - correctCount - wrongCount;
  const percentage = ((score / currentQuestions.length) * 100).toFixed(2);

  content.innerHTML = `
    <h2>${quizTitle} Completed!</h2>
    <h3>Your Score: ${score.toFixed(2)} / ${currentQuestions.length} (${percentage}%)</h3>
    <p>Total Questions: ${currentQuestions.length}</p>
    <p>Correct Answers: ${correctCount}</p>
    <p>Wrong Answers: ${wrongCount}</p>
    <p>Unattempted: ${unanswered}</p>
    <button onclick="showMockTests()">Mock Tests</button>
    <button onclick="showSubjects()">Subjects</button>
    <button onclick="reviewAnswers()">Review Answers</button>
  `;
}

function reviewAnswers() {
  content.innerHTML = `
    <h2>Answer Review — ${quizTitle}</h2>
    <div id="review-list"></div>
    <button onclick="showMockTests()">Mock Tests</button>
    <button onclick="showSubjects()">Subjects</button>
  `;

  const list = document.getElementById("review-list");

  currentQuestions.forEach((q, index) => {
    const answer = userAnswers[index];

    const item = document.createElement("div");
    item.style.background = "white";
    item.style.color = "#0f172a";
    item.style.padding = "12px";
    item.style.marginBottom = "10px";
    item.style.borderRadius = "10px";

    const status = answer === null
      ? "Unattempted"
      : answer === q.answer
        ? "Correct"
        : "Incorrect";

    item.innerHTML = `
      <h4>Question ${index + 1} (${q.subject} · ${q.topic}): ${status}</h4>
      <p>${q.question}</p>
      <p>Your answer: ${answer === null ? "Not attempted" : q.options[answer]}</p>
      <p>Correct answer: ${q.options[q.answer]}</p>
      <p>${q.explanation}</p>
    `;

    list.appendChild(item);
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}

showMockTests();

