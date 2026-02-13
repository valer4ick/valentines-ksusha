function createFloatingHearts() {
  const container = document.getElementById("background-hearts");
  if (!container) return;

  container.innerHTML = "";

  const count = 26;
  const symbols = ["❤", "💕", "💗", "💖", "💘"];

  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.className = "floating-heart";
    span.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    span.style.left = Math.random() * 100 + "vw";
    span.style.top = Math.random() * 30 + "vh";
    span.style.animationDelay = Math.random() * 6 + "s";
    span.style.animationDuration = 9 + Math.random() * 9 + "s";
    span.style.fontSize = 14 + Math.random() * 16 + "px";
    container.appendChild(span);
  }
}

function showSection(section) {
  if (!section) return;
  section.classList.remove("card__section--hidden");
}

function hideSection(section) {
  if (!section) return;
  section.classList.add("card__section--hidden");
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function setupPhotoFrames() {
  const photoFrames = document.querySelectorAll(".photo-frame__img");
  photoFrames.forEach((img) => {
    if (img.src && img.src !== window.location.href) {
      img.addEventListener("load", () => {
        const placeholder = img.nextElementSibling;
        if (placeholder && placeholder.classList.contains("photo-frame__placeholder")) {
          placeholder.style.display = "none";
        }
      });
      img.addEventListener("error", () => {
        const placeholder = img.nextElementSibling;
        if (placeholder && placeholder.classList.contains("photo-frame__placeholder")) {
          placeholder.style.display = "flex";
        }
      });
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  createFloatingHearts();
  setupPhotoFrames();

  const progressBar = document.getElementById("progress-bar");
  const progressLabel = document.getElementById("progress-label");

  const introSection = document.getElementById("intro-section");
  const memoriesSection = document.getElementById("memories-section");
  const messageSection = document.getElementById("message-section");
  const secretSection = document.getElementById("secret-section");
  const jarSection = document.getElementById("jar-section");
  const dateSection = document.getElementById("date-section");
  const gameSection = document.getElementById("game-section");
  const quizSection = document.getElementById("quiz-section");
  const finalSection = document.getElementById("final-section");

  const sections = [
    introSection,
    memoriesSection,
    messageSection,
    secretSection,
    jarSection,
    dateSection,
    gameSection,
    quizSection,
    finalSection,
  ].filter(Boolean);

  const stepSections = [
    introSection,
    memoriesSection,
    messageSection,
    secretSection,
    jarSection,
    dateSection,
    gameSection,
    quizSection,
  ].filter(Boolean);

  function setProgress(stepIndex) {
    const total = stepSections.length;
    const safeIndex = clamp(stepIndex, 0, total - 1);
    const pct = ((safeIndex + 1) / total) * 100;
    if (progressBar) progressBar.style.width = pct + "%";
    if (progressLabel) progressLabel.textContent = `Шаг ${safeIndex + 1} из ${total}`;
  }

  function goTo(section, stepIndex) {
    if (!section) return;
    
    // Hide all sections except the target one
    sections.forEach((s) => {
      if (s && s !== section) {
        hideSection(s);
      }
    });

    // Show target section
    showSection(section);
    
    // Update progress
    if (typeof stepIndex === "number") setProgress(stepIndex);
    
    // Scroll to section
    setTimeout(() => {
      section.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  }

  // Start
  const startBtn = document.getElementById("start-journey");
  if (startBtn && memoriesSection) {
    startBtn.addEventListener("click", () => {
      goTo(memoriesSection, 1);
    });
  }

  // Modal hearts messages
  const heartButtons = Array.from(document.querySelectorAll(".heart-card"));
  const modal = document.getElementById("heart-modal");
  const modalText = document.getElementById("modal-text");
  const modalClose = document.getElementById("modal-close");

  if (modal && modalText && modalClose) {
    heartButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const message = btn.getAttribute("data-message") || "";
        modalText.textContent = message;
        modal.classList.add("modal--visible");
      });
    });

    modalClose.addEventListener("click", () => modal.classList.remove("modal--visible"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("modal--visible");
    });
  }

  // Nav buttons
  const toMessageBtn = document.getElementById("to-message");
  if (toMessageBtn && messageSection) {
    toMessageBtn.addEventListener("click", () => goTo(messageSection, 2));
  }

  const backToMemoriesBtn = document.getElementById("back-to-memories");
  if (backToMemoriesBtn && memoriesSection) {
    backToMemoriesBtn.addEventListener("click", () => goTo(memoriesSection, 1));
  }

  const toSecretBtn = document.getElementById("to-secret");
  if (toSecretBtn && secretSection) {
    toSecretBtn.addEventListener("click", () => goTo(secretSection, 3));
  }

  const backToMessageBtn = document.getElementById("back-to-message");
  if (backToMessageBtn && messageSection) {
    backToMessageBtn.addEventListener("click", () => goTo(messageSection, 2));
  }

  const toJarBtn = document.getElementById("to-jar");
  const backToSecretBtn = document.getElementById("back-to-secret");
  if (backToSecretBtn && secretSection) backToSecretBtn.addEventListener("click", () => goTo(secretSection, 3));
  if (toJarBtn && jarSection) toJarBtn.addEventListener("click", () => goTo(jarSection, 4));

  const toDateBtn = document.getElementById("to-date");
  const backToJarBtn = document.getElementById("back-to-jar");
  if (backToJarBtn && jarSection) backToJarBtn.addEventListener("click", () => goTo(jarSection, 4));
  if (toDateBtn && dateSection) toDateBtn.addEventListener("click", () => goTo(dateSection, 5));

  const toGameBtn = document.getElementById("to-game");
  const backToDateBtn = document.getElementById("back-to-date");
  if (backToDateBtn && dateSection) backToDateBtn.addEventListener("click", () => goTo(dateSection, 5));
  if (toGameBtn && gameSection) toGameBtn.addEventListener("click", () => goTo(gameSection, 6));

  const toQuizBtn = document.getElementById("to-quiz");
  const backToGameBtn = document.getElementById("back-to-game");
  if (backToGameBtn && gameSection) backToGameBtn.addEventListener("click", () => goTo(gameSection, 6));
  if (toQuizBtn && quizSection) toQuizBtn.addEventListener("click", () => goTo(quizSection, 7));

  // Secret gate
  const secretInput = document.getElementById("secret-input");
  const secretCheck = document.getElementById("secret-check");
  const secretHint = document.getElementById("secret-hint");
  let secretUnlocked = false;

  function setSecretHint(text, isOk) {
    if (!secretHint) return;
    secretHint.textContent = text;
    secretHint.style.color = isOk ? "#ff2e74" : "";
  }

  function checkSecret() {
    const val = (secretInput && "value" in secretInput ? secretInput.value : "").trim().toLowerCase();
    // мягко: принимаем варианты
    const ok = val === "оксана" || val === "oksana" || val === "ксюша" || val === "ксения" || val === "ksyusha" || val === "kseniya";
    if (ok) {
      secretUnlocked = true;
      setSecretHint("Открыто. Конечно же, это ты, Оксана 💗", true);
      if (toJarBtn) toJarBtn.disabled = false;
    } else {
      setSecretHint("Ммм… почти 🙂 Подсказка: попробуй своё полное имя.", false);
    }
  }

  if (toJarBtn) toJarBtn.disabled = true;
  if (secretCheck) secretCheck.addEventListener("click", checkSecret);
  if (secretInput) {
    secretInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") checkSecret();
    });
  }

  // Jar of compliments
  const jarPick = document.getElementById("jar-pick");
  const jarNote = document.getElementById("jar-note");
  const notes = [
    "Ты красивая так, что иногда хочется просто смотреть и молчать.",
    "С тобой уютно. По‑настоящему.",
    "Ты умеешь делать мир добрее — даже одним сообщением.",
    "Ты — мой любимый человек. И это самая приятная привычка.",
    "Если бы нежность имела имя — я бы назвал её твоим.",
    "Ты вдохновляешь меня становиться лучше. Не давлением — теплом.",
    "Твоя улыбка — мой маленький домашний свет.",
    "Я горжусь тобой. Очень.",
  ];

  if (jarPick && jarNote) {
    jarPick.addEventListener("click", () => {
      const text = notes[Math.floor(Math.random() * notes.length)];
      jarNote.textContent = text;
    });
  }

  // Date builder
  const dateChoices = document.getElementById("date-choices");
  const timeChoices = document.getElementById("time-choices");
  const dateSummary = document.getElementById("date-summary");
  let chosenKind = "";
  let chosenTime = "";

  function updateSummary() {
    if (!dateSummary) return;
    if (!chosenKind && !chosenTime) {
      dateSummary.textContent = "Выбери вариант — и я соберу его в одну строчку.";
      return;
    }
    const kind = chosenKind || "что‑то особенное";
    const time = chosenTime || "когда захочешь";
    dateSummary.textContent = `Договорились: ${kind} ${time}. А главное — вместе 💗`;
  }

  function setActive(container, button) {
    if (!container) return;
    Array.from(container.querySelectorAll(".chip")).forEach((el) => el.classList.remove("is-active"));
    if (button) button.classList.add("is-active");
  }

  if (dateChoices) {
    dateChoices.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(".chip") : null;
      if (!btn) return;
      chosenKind = btn.getAttribute("data-kind") || "";
      setActive(dateChoices, btn);
      updateSummary();
    });
  }

  if (timeChoices) {
    timeChoices.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(".chip") : null;
      if (!btn) return;
      chosenTime = btn.getAttribute("data-time") || "";
      setActive(timeChoices, btn);
      updateSummary();
    });
  }

  // Game: catch hearts
  const gameStart = document.getElementById("game-start");
  const gameField = document.getElementById("game-field");
  const gameScore = document.getElementById("game-score");
  const gameTime = document.getElementById("game-time");
  const gameResult = document.getElementById("game-result");

  let gameRunning = false;
  let score = 0;
  let timeLeft = 10;
  let timerId = null;
  let spawnId = null;

  function setScore(n) {
    score = n;
    if (gameScore) gameScore.textContent = String(score);
  }

  function setTime(n) {
    timeLeft = n;
    if (gameTime) gameTime.textContent = String(timeLeft);
  }

  function clearGame() {
    if (timerId) clearInterval(timerId);
    if (spawnId) clearInterval(spawnId);
    timerId = null;
    spawnId = null;
    gameRunning = false;
    if (gameField) gameField.innerHTML = "";
  }

  function spawnHeart() {
    if (!gameField) return;
    const rect = gameField.getBoundingClientRect();
    const heart = document.createElement("button");
    heart.type = "button";
    heart.className = "catch-heart";
    heart.textContent = ["💗", "💖", "💕", "💘", "❤"][Math.floor(Math.random() * 5)];

    const x = 10 + Math.random() * (rect.width - 20);
    const y = 10 + Math.random() * (rect.height - 20);
    heart.style.left = x + "px";
    heart.style.top = y + "px";

    const ttl = 700 + Math.random() * 700;
    const removeTimeout = setTimeout(() => {
      if (heart.isConnected) heart.remove();
    }, ttl);

    heart.addEventListener("click", () => {
      clearTimeout(removeTimeout);
      setScore(score + 1);
      heart.remove();
    });

    gameField.appendChild(heart);
  }

  function startGame() {
    if (!gameField || gameRunning) return;
    clearGame();
    if (gameResult) gameResult.textContent = "";
    setScore(0);
    setTime(10);
    gameRunning = true;

    spawnId = setInterval(spawnHeart, 280);
    timerId = setInterval(() => {
      setTime(timeLeft - 1);
      if (timeLeft <= 0) {
        clearGame();
        const msg =
          score >= 12
            ? `Ого! ${score} сердечек — ты просто магия 💖`
            : `Поймано ${score} сердечек. Я бы всё равно отдал тебе все свои 💗`;
        if (gameResult) gameResult.textContent = msg;
      }
    }, 1000);
  }

  if (gameStart) gameStart.addEventListener("click", startGame);

  // Quiz logic -> unlock final + button
  const quizOptions = Array.from(document.querySelectorAll(".quiz-option"));
  const quizResult = document.getElementById("quiz-result");
  const toFinalBtn = document.getElementById("to-final");
  if (toFinalBtn) toFinalBtn.disabled = true;

  if (quizOptions.length && quizResult) {
    quizOptions.forEach((option) => {
      option.addEventListener("click", () => {
        const isCorrect = option.classList.contains("quiz-option--correct");
        if (isCorrect) {
          quizResult.textContent = "Правильный ответ — бесконечно. И даже чуть-чуть больше ♾️💗";
          if (toFinalBtn) toFinalBtn.disabled = false;
        } else {
          quizResult.textContent =
            "Неправильно 🙂 Я люблю тебя гораздо сильнее, чем просто «немного» или «сильно».";
        }
      });
    });
  }

  if (toFinalBtn && finalSection) {
    toFinalBtn.addEventListener("click", () => {
      goTo(finalSection, stepSections.length - 1);
    });
  }

  // Restart
  const restartBtn = document.getElementById("restart");
  if (restartBtn) {
    restartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      
      // Close modal if open
      if (modal) modal.classList.remove("modal--visible");
      
      // Clear game state
      clearGame();
      if (gameResult) gameResult.textContent = "";
      if (gameScore) gameScore.textContent = "0";
      if (gameTime) gameTime.textContent = "10";
      
      // Clear quiz
      if (quizResult) quizResult.textContent = "";
      if (toFinalBtn) toFinalBtn.disabled = true;
      
      // Clear jar
      if (jarNote) jarNote.textContent = "";
      
      // Clear date choices
      chosenKind = "";
      chosenTime = "";
      updateSummary();
      if (dateChoices) Array.from(dateChoices.querySelectorAll(".chip")).forEach((el) => el.classList.remove("is-active"));
      if (timeChoices) Array.from(timeChoices.querySelectorAll(".chip")).forEach((el) => el.classList.remove("is-active"));
      
      // Clear secret
      secretUnlocked = false;
      if (toJarBtn) toJarBtn.disabled = true;
      if (secretHint) secretHint.textContent = "";
      if (secretInput && "value" in secretInput) secretInput.value = "";
      
      // Hide all sections including final
      sections.forEach((s) => {
        if (s && s !== introSection) {
          hideSection(s);
        }
      });
      
      // Show intro section after a small delay to ensure transitions complete
      setTimeout(() => {
        if (introSection) {
          showSection(introSection);
          setProgress(0);
        }
        // Scroll to top
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 100);
    });
  }

  // initial state
  sections.forEach((s) => s && hideSection(s));
  showSection(introSection);
  setProgress(0);
});

