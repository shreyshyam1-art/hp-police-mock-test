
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

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let correctCount = 0;
let wrongCount = 0;
let timerInterval = null;
let timeLeft = 120 * 60;

function showMockTests() {
  content.innerHTML = `
    <h2>Full Mock Tests</h2>
    <p>50 Mock Tests | 120 Minutes each</p>
    <p>Currently available questions are only samples.</p>
    <div class="subjects" id="test-list"></div>
  `;

  const list = document.getElementById("test-list");

  for (let i = 1; i <= 50; i++) {
    const button = document.createElement("button");
    button.className = "subject-card";

    const start = (i - 1) * 90;
    const available = Math.min(
      90,
      Math.max(0, questionBank.length - start)
    );

    button.textContent = available > 0
      ? `Mock Test ${i} (${available} questions)`
      : `Mock Test ${i} (Coming Soon)`;

    button.disabled = available === 0;
    button.onclick = () => startMockTest(i);

    list.appendChild(button);
  }
}

function showSubjects() {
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
  const start = (testNumber - 1) * 90;

  currentQuestions = questionBank.slice(start, start + 90);

  if (currentQuestions.length === 0) {
    alert("Questions for this test are being prepared.");
    return;
  }

  startQuiz("Mock Test " + testNumber, true);
}

function startPractice(subject, topic) {
  currentQuestions = questionBank.filter(q =>
    q.subject === subject && q.topic === topic
  );

  if (currentQuestions.length === 0) {
    content.innerHTML = `
      <h2>${topic}</h2>
      <p>Questions for this topic are being prepared.</p>
      <button onclick="showTopics('${subject}')">Back</button>
    `;
    return;
  }

  startQuiz(topic, false);
}

function startQuiz(title, isMock) {
  clearInterval(timerInterval);

  currentIndex = 0;
  score = 0;
  correctCount = 0;
  wrongCount = 0;
  timeLeft = 120 * 60;

  content.innerHTML = `
    <h2>${title}</h2>
    <p id="timer"></p>
    <div id="question-box"></div>
  `;

  if (isMock) {
    updateTimer();

    timerInterval = setInterval(() => {
      timeLeft--;
      updateTimer();

      if (timeLeft <= 0) {
        showResult();
      }
    }, 1000);
  } else {
    document.getElementById("timer").textContent =
      "Subject Practice";
  }

  showQuestion();
}

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  document.getElementById("timer").textContent =
    `Time Left: ${minutes}:${String(seconds).padStart(2, "0")}`;
}

function showQuestion() {
  if (currentIndex >= currentQuestions.length) {
    showResult();
    return;
  }

  const q = currentQuestions[currentIndex];

  const box = document.getElementById("question-box");

  box.innerHTML = `
    <p>Question ${currentIndex + 1} of ${currentQuestions.length}</p>
    <h3>${q.question}</h3>
    <div id="options"></div>
    <button id="next-button" disabled>Submit Answer</button>
    <button id="skip-button">Skip Question</button>
  `;

  const options = document.getElementById("options");

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "subject-card";
    button.style.width = "100%";
    button.style.marginBottom = "8px";
    button.textContent = option;

    button.onclick = () => {
      document.querySelectorAll("#options button").forEach(b => {
        b.style.border = "1px solid #e1e7ef";
      });

      button.style.border = "2px solid #123b67";
      document.getElementById("next-button").disabled = false;
      document.getElementById("next-button").onclick = () =>
        checkAnswer(index);
    };

    options.appendChild(button);
  });

  document.getElementById("skip-button").onclick = () => {
    currentIndex++;
    showQuestion();
  };
}

function checkAnswer(selectedAnswer) {
  const q = currentQuestions[currentIndex];

  if (selectedAnswer === q.answer) {
    score += 1;
    correctCount++;
  } else {
    score -= 0.25;
    wrongCount++;
  }

  const box = document.getElementById("question-box");

  box.innerHTML = `
    <h3>${selectedAnswer === q.answer ? "Correct!" : "Incorrect!"}</h3>
    <p>Correct Answer: ${q.options[q.answer]}</p>
    <p>${q.explanation}</p>
    <button id="continue-button">
      ${currentIndex === currentQuestions.length - 1
        ? "See Result"
        : "Next Question"}
    </button>
  `;

  document.getElementById("continue-button").onclick = () => {
    currentIndex++;
    showQuestion();
  };
}

function showResult() {
  clearInterval(timerInterval);

  const unanswered =
    currentQuestions.length - correctCount - wrongCount;

  content.innerHTML = `
    <h2>Test Completed!</h2>
    <h3>Your Score: ${score.toFixed(2)}</h3>
    <p>Total Questions: ${currentQuestions.length}</p>
    <p>Correct Answers: ${correctCount}</p>
    <p>Wrong Answers: ${wrongCount}</p>
    <p>Unattempted: ${unanswered}</p>
    <button onclick="showMockTests()">Mock Tests</button>
    <button onclick="showSubjects()">Subjects</button>
  `;
}
