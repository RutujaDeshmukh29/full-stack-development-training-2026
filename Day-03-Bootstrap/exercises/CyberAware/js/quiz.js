/* ==========================================================================
   CYBERAWARE KNOWLEDGE QUIZ
   Five interactive multiple-choice questions with instant explanations
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initKnowledgeQuiz();
});

const QUIZ_QUESTIONS = [
  {
    question: "Which password strategy gives your accounts the strongest protection?",
    options: [
      "Using your birth year with one special symbol across every site",
      "Using a unique 12+ character passphrase for each account",
      "Adding '123' to the end of the same root password",
      "Saving your single favorite password in a plain text file"
    ],
    correctIndex: 1,
    explanation:
      "Unique, long passphrases stop attackers from breaking into multiple accounts if one service suffers a data breach."
  },
  {
    question: "You receive an urgent SMS claiming your bank account will close in 1 hour unless you click a link. What should you do?",
    options: [
      "Click the link quickly so your account stays open",
      "Reply to the SMS with your customer ID to ask for details",
      "Ignore the link and visit your bank's official app or typed URL directly",
      "Forward the SMS to friends to ask if it looks real"
    ],
    correctIndex: 2,
    explanation:
      "Artificial urgency is a classic phishing tactic. Always check account alerts through the official website or app directly."
  },
  {
    question: "Why is Two-Factor Authentication (2FA) recommended even when you already use a strong password?",
    options: [
      "It makes your internet connection faster",
      "It blocks a thief from signing in using only a stolen or leaked password",
      "It automatically removes all viruses from your device",
      "It allows you to reuse the same password safely everywhere"
    ],
    correctIndex: 1,
    explanation:
      "2FA requires a second verification factor (such as an authenticator code or security key), stopping password-only attacks."
  },
  {
    question: "When connected to free public Wi-Fi at an airport or café, which action should you avoid?",
    options: [
      "Reading public news websites over HTTPS",
      "Checking local weather forecasts",
      "Logging into online banking or entering payment details without a VPN",
      "Viewing an offline saved document"
    ],
    correctIndex: 2,
    explanation:
      "Open public networks can expose traffic to interception or evil-twin hotspots. Use cellular data or a trusted VPN for sensitive logins."
  },
  {
    question: "Why is it important to install operating system and browser updates promptly?",
    options: [
      "Updates only change desktop wallpapers and icon colors",
      "Updates patch known security vulnerabilities before attackers exploit them",
      "Updates permanently disable firewalls so apps run faster",
      "Updates delete old passwords automatically"
    ],
    correctIndex: 1,
    explanation:
      "Security updates fix newly discovered flaws that malware and automated exploit kits actively target."
  }
];

function initKnowledgeQuiz() {
  const progressLabel = document.getElementById("quizProgressLabel");
  const scoreLive = document.getElementById("quizScoreLive");
  const progressTrack = document.getElementById("quizProgressBarTrack");
  const progressFill = document.getElementById("quizProgressFill");

  const questionView = document.getElementById("quizQuestionView");
  const questionText = document.getElementById("quizQuestionText");
  const optionsList = document.getElementById("quizOptionsList");
  const feedbackBox = document.getElementById("quizFeedbackBox");
  const feedbackStatus = document.getElementById("quizFeedbackStatus");
  const feedbackText = document.getElementById("quizFeedbackText");
  const nextBtn = document.getElementById("quizNextBtn");

  const summaryView = document.getElementById("quizSummaryView");
  const finalBadge = document.getElementById("quizFinalBadge");
  const finalTitle = document.getElementById("quizFinalTitle");
  const finalMessage = document.getElementById("quizFinalMessage");
  const reviewList = document.getElementById("quizReviewList");
  const restartBtn = document.getElementById("quizRestartBtn");

  if (!questionText || !optionsList || !nextBtn || !restartBtn) return;

  const optionLetters = ["A", "B", "C", "D"];
  let currentIndex = 0;
  let score = 0;
  let userResults = [];

  const updateProgressBar = (stepNumber) => {
    const percent = Math.round((stepNumber / QUIZ_QUESTIONS.length) * 100);
    progressFill.style.width = `${percent}%`;
    progressTrack.setAttribute("aria-valuenow", String(percent));
  };

  const renderQuestion = () => {
    const current = QUIZ_QUESTIONS[currentIndex];
    progressLabel.textContent = `Question ${currentIndex + 1} of ${QUIZ_QUESTIONS.length}`;
    scoreLive.textContent = `Score: ${score}`;
    updateProgressBar(currentIndex + 1);

    questionText.textContent = current.question;
    optionsList.innerHTML = "";
    feedbackBox.classList.add("hidden");
    feedbackBox.classList.remove("correct", "wrong");
    nextBtn.classList.add("hidden");

    current.options.forEach((optionText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = optionLetters[idx];

      const label = document.createElement("span");
      label.textContent = optionText;

      btn.appendChild(letter);
      btn.appendChild(label);
      btn.addEventListener("click", () => handleAnswer(idx, btn));
      optionsList.appendChild(btn);
    });
  };

  const handleAnswer = (selectedIdx, selectedBtn) => {
    const current = QUIZ_QUESTIONS[currentIndex];
    const isCorrect = selectedIdx === current.correctIndex;
    const allButtons = optionsList.querySelectorAll(".quiz-option-btn");

    allButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === current.correctIndex) {
        btn.classList.add("correct");
      }
    });

    if (isCorrect) {
      score += 1;
      scoreLive.textContent = `Score: ${score}`;
      feedbackBox.classList.add("correct");
      feedbackStatus.textContent = "✓ Correct!";
    } else {
      selectedBtn.classList.add("wrong");
      feedbackBox.classList.add("wrong");
      feedbackStatus.textContent = "✕ Not quite right";
    }

    feedbackText.textContent = current.explanation;
    feedbackBox.classList.remove("hidden");

    userResults.push({
      question: current.question,
      isCorrect,
      explanation: current.explanation
    });

    nextBtn.textContent =
      currentIndex === QUIZ_QUESTIONS.length - 1 ? "View Final Results →" : "Next Question →";
    nextBtn.classList.remove("hidden");
  };

  const showSummary = () => {
    questionView.classList.add("hidden");
    summaryView.classList.remove("hidden");
    progressLabel.textContent = "Assessment Complete";
    updateProgressBar(QUIZ_QUESTIONS.length);

    finalBadge.textContent = `${score} / ${QUIZ_QUESTIONS.length}`;

    if (score === QUIZ_QUESTIONS.length) {
      finalTitle.textContent = "Cyber Guardian!";
      finalMessage.textContent =
        "Outstanding work—you answered every scenario correctly and demonstrated strong digital safety instincts.";
    } else if (score >= 3) {
      finalTitle.textContent = "Solid Awareness";
      finalMessage.textContent =
        "You have a strong foundation. Review the explanations below to lock in the remaining habits.";
    } else {
      finalTitle.textContent = "Keep Practicing";
      finalMessage.textContent =
        "Review the threats, safety habits, and explanations below—then try the quiz again!";
    }

    reviewList.innerHTML = "";
    userResults.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = `review-item${item.isCorrect ? "" : " incorrect"}`;

      const heading = document.createElement("strong");
      heading.textContent = `Q${idx + 1}: ${item.isCorrect ? "✓ Correct" : "✕ Needs Review"} — ${item.question}`;

      const note = document.createElement("span");
      note.textContent = item.explanation;

      card.appendChild(heading);
      card.appendChild(note);
      reviewList.appendChild(card);
    });
  };

  nextBtn.addEventListener("click", () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      currentIndex += 1;
      renderQuestion();
    } else {
      showSummary();
    }
  });

  restartBtn.addEventListener("click", () => {
    currentIndex = 0;
    score = 0;
    userResults = [];
    summaryView.classList.add("hidden");
    questionView.classList.remove("hidden");
    renderQuestion();
  });

  renderQuestion();
}
