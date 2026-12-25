
const content = document.getElementById("content");

function showMockTests() {
  content.innerHTML = `
    <h2>Full Mock Tests</h2>
    <p>Choose your practice test.</p>
    <div class="subjects" id="test-list"></div>
  `;

  const list = document.getElementById("test-list");

  for (let i = 1; i <= 50; i++) {
    const button = document.createElement("button");
    button.className = "subject-card";
    button.textContent = "Mock Test " + i;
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

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let selectedAnswer = null;

function startMockTest(testNumber) {
  currentQuestions = questionBank.slice(
    (testNumber - 1) * 90,
    testNumber * 90
  );

  if (currentQuestions.length === 0) {
    content.innerHTML = `
      <h2>Mock Test ${testNumber}</h2>
      <p>Question bank is being prepared.</p>
      <button onclick="showMockTests()">Back</button>
    `;
    return;
  }

  startQuiz("Mock Test " + testNumber);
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

  startQuiz(topic);
}

function startQuiz(title) {
  currentIndex = 0;
  score = 0;
  content.innerHTML = `
    <h2>${title}</h2>
    <div id="question-box"></div>
  `;
  showQuestion();
}

function showQuestion() {
  const q = currentQuestions[currentIndex];
  selectedAnswer = null;

  const box = document.getElementById("question-box");

  box.innerHTML = `
    <p>Question ${currentIndex + 1} of ${currentQuestions.length}</p>
    <h3>${q.question}</h3>
    <div id="options"></div>
    <button id="next-button" disabled>Submit Answer</button>
  `;

  const options = document.getElementById("options");

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "subject-card";
    button.style.width = "100%";
    button.style.marginBottom = "8px";
    button.textContent = option;

    button.onclick = () => {
      selectedAnswer = index;
      document.querySelectorAll("#options button").forEach(b => {
        b.style.border = "1px solid #e1e7ef";
      });
      button.style.border = "2px solid #123b67";
      document.getElementById("next-button").disabled = false;
    };

    options.appendChild(button);
  });

  document.getElementById("next-button").onclick = checkAnswer;
}


function checkAnswer() {
  const q = currentQuestions[currentIndex];

  if (selectedAnswer === q.answer) {
    score += 1;
  } else {
    score -= 0.25;
  }

  const box = document.getElementById("question-box");

  box.innerHTML = `
    <h3>${selectedAnswer === q.answer ? "Correct!" : "Incorrect!"}</h3>
    <p>Correct answer: ${q.options[q.answer]}</p>
    <p>${q.explanation}</p>
    <button id="continue-button">
      ${currentIndex === currentQuestions.length - 1 ? "See Result" : "Next Question"}
    </button>
  `;

  document.getElementById("continue-button").onclick = () => {
    currentIndex++;

    if (currentIndex < currentQuestions.length) {
      showQuestion();
    } else {
      showResult();
    }
  };
}


function showResult() {
  content.innerHTML = `
    <h2>Test Completed!</h2>
   <h3>Your Score: ${score.toFixed(2)} / ${currentQuestions.length}</h3>
    <p>Correct Answers: ${score}</p>
    <p>Incorrect Answers: ${currentQuestions.length - score}</p>
    <button onclick="showMockTests()">Mock Tests</button>
    <button onclick="showSubjects()">Subjects</button>
  `;
}
