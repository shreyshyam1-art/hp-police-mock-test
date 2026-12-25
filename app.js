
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
    "Rational Numbers",
    "Fractions and Decimals",
    "Mensuration",
    "Surface Area and Volumes",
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

const subjectsContainer = document.getElementById("subjects");
const quizSection = document.getElementById("quiz");
const quizTitle = document.getElementById("quiz-title");
const questionArea = document.getElementById("question-area");

function showSubjects() {
  subjectsContainer.innerHTML = "";

  Object.keys(syllabus).forEach(subject => {
    const card = document.createElement("button");
    card.className = "subject-card";
    card.textContent = subject;

    card.addEventListener("click", () => {
      showTopics(subject);
    });

    subjectsContainer.appendChild(card);
  });
}

function showTopics(subject) {
  quizSection.hidden = false;
  quizTitle.textContent = subject + " – Topics";
  questionArea.innerHTML = "";

  syllabus[subject].forEach(topic => {
    const card = document.createElement("button");
    card.className = "subject-card";
    card.textContent = topic;

    card.addEventListener("click", () => {
      quizTitle.textContent = topic;
      questionArea.innerHTML =
        "<p>Selected subject: " + subject +
        "</p><p>Selected topic: " + topic +
        "</p><p>Practice questions will be added in the next step.</p>";
    });

    questionArea.appendChild(card);
  });

  const backButton = document.createElement("button");
  backButton.textContent = "Back to Subjects";
  backButton.style.marginTop = "15px";
  backButton.addEventListener("click", () => {
    quizSection.hidden = true;
  });

  questionArea.appendChild(backButton);
}

showSubjects();
