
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
let userAnswers = [];
let timerInterval = null;
let timeLeft = 120 * 60;
let isMockTest = false;
let quizTitle = "";

function showMockTests() {
  clearInterval(timerInterval);

  content.innerHTML = `
    <h2>Full Mock Tests</h2>
    <p>50 Mock Tests | 120 Minutes each</p>
    <p>Question bank is being prepared test-wise.</p>
    <div class="subjects" id="test-list"></div>
  `;

  const list = document.getElementById("test-list");

  for (let i = 1; i <= 50; i++) {
    const start = (i - 1) * 90;
    const available = Math.min(
      90,
      Math.max(0, questionBank.length - start)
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

function startQuiz(title, mock) {
  clearInterval(timerInterval);

  currentIndex = 0;
  userAnswers = new Array(currentQuestions.length).fill(null);
  timeLeft = 120 * 60;
  isMockTest = mock;
  quizTitle = title;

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
  const timer = document.getElementById("timer");

  if (!timer) return;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  timer.textContent =
    `Time Left: ${minutes}:${String(seconds).padStart(2, "0")}`;
}

function showQuestion() {
  if (currentIndex >= currentQuestions.length) {
    currentIndex = currentQuestions.length - 1;
  }

  const q = currentQuestions[currentIndex];
  const savedAnswer = userAnswers[currentIndex];

  const box = document.getElementById("question-box");

  box.innerHTML = `
    <p>Question ${currentIndex + 1} of ${currentQuestions.length}</p>
    <p>Answered: ${userAnswers.filter(a => a !== null).length}
      | Unanswered: ${userAnswers.filter(a => a === null).length}</p>

    <h3>${q.question}</h3>

    <div id="options"></div>

    <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:18px;">
      <button id="previous-button"
        ${currentIndex === 0 ? "disabled" : ""}>
        Previous
      </button>

      <button id="skip-button">Skip</button>

      <button id="next-button"
        ${currentIndex === currentQuestions.length - 1 ? "disabled" : ""}>
        Next
      </button>
    </div>

    <button id="finish-button" style="margin-top:15px;">
      Submit Test
    </button>
  `;

  const options = document.getElementById("options");

  q.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "subject-card";
    button.style.width = "100%";
    button.style.marginBottom = "8px";
    button.textContent = option;

    if (savedAnswer === index) {
      button.style.border = "2px solid #123b67";
      button.style.background = "#e5effb";
    }

    button.onclick = () => {
      userAnswers[currentIndex] = index;
      showQuestion();
    };

    options.appendChild(button);
  });

  document.getElementById("previous-button").onclick = () => {
    if (currentIndex > 0) {
      currentIndex--;
      showQuestion();
    }
  };

  document.getElementById("next-button").onclick = () => {
    if (currentIndex < currentQuestions.length - 1) {
      currentIndex++;
      showQuestion();
    }
  };

  document.getElementById("skip-button").onclick = () => {
    if (currentIndex < currentQuestions.length - 1) {
      currentIndex++;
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

  let score = 0;
  let correctCount = 0;
  let wrongCount = 0;

  currentQuestions.forEach((q, index) => {
    const answer = userAnswers[index];

    if (answer === null) {
      return;
    }

    if (answer === q.answer) {
      score += 1;
      correctCount++;
    } else {
      score -= 0.25;
      wrongCount++;
    }
  });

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
    <button onclick="reviewAnswers()">Review Answers</button>
  `;
}

function reviewAnswers() {
  content.innerHTML = `
    <h2>Answer Review</h2>
    <div id="review-list"></div>
    <button onclick="showMockTests()">Mock Tests</button>
    <button onclick="showSubjects()">Subjects</button>
  `;

  const list = document.getElementById("review-list");

  currentQuestions.forEach((q, index) => {
    const answer = userAnswers[index];

    const item = document.createElement("div");
    item.style.background = "white";
    item.style.padding = "12px";
    item.style.marginBottom = "10px";
    item.style.borderRadius = "10px";

    const status = answer === null
      ? "Unattempted"
      : answer === q.answer
        ? "Correct"
        : "Incorrect";

    item.innerHTML = `
      <h4>Question ${index + 1}: ${status}</h4>
      <p>${q.question}</p>
      <p>Your answer: ${answer === null ? "Not attempted" : q.options[answer]}</p>
      <p>Correct answer: ${q.options[q.answer]}</p>
      <p>${q.explanation}</p>
    `;

    list.appendChild(item);
  });
}
