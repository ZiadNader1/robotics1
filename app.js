// Robotics Study Hub - Interactive Application Logic

// Localization Dictionary
const TRANSLATIONS = {
  en: {
    welcomeTitle: "Robotics Study Hub",
    welcomeH2: "Master <span>Robotics Concepts</span>",
    welcomeDesc: "Interactive study engine designed for Robotics Lectures. Test your understanding of Kalman Filters, Localization, and Occupancy Grid Mapping.",
    quizModeTitle: "Interactive Quiz Mode",
    quizModeDesc: "Answer questions with immediate feedback, progress tracking, time tracking, and synthesized sounds.",
    studyModeTitle: "Study & Browse Deck",
    studyModeDesc: "Read all questions, answers, and detailed explanations at your own pace. Built-in instant search.",
    startBtn: "Start Quiz",
    browseBtn: "Browse Deck",
    statsTitle: "Lecture Breakdown",
    statQuestions: "Total Questions",
    statDuration: "Target Duration",
    statDurationVal: "15 Mins",
    activeQuestion: "Question",
    of: "of",
    backToMenu: "Exit to Menu",
    explanation: "Concept Explanation",
    revealAnswer: "Reveal Answer",
    next: "Next",
    prev: "Previous",
    finish: "Finish Quiz",
    searchPlaceholder: "Search questions (e.g., sonar, kalman, log-odds)...",
    studyTitle: "Lecture Study Deck",
    resultTitle: "Quiz Summary",
    resultExcellent: "Excellent Calibration! 🤖",
    resultGood: "Good Performance! 🦾",
    resultTryAgain: "Re-calibration Required! ⚙️",
    score: "Score",
    correct: "Correct",
    incorrect: "Incorrect",
    time: "Time",
    reviewTitle: "Question Review",
    retakeBtn: "Retake Quiz",
    legendCorrect: "Correct",
    legendIncorrect: "Incorrect",
    legendUnanswered: "Unanswered",
    showingResults: "Showing",
    questionsFound: "questions found"
  },
  ar: {
    welcomeTitle: "بوابة دراسة الروبوتات",
    welcomeH2: "احترف <span>مفاهيم الروبوتات</span>",
    welcomeDesc: "محرك دراسة تفاعلي مصمم لمحاضرات الروبوتات. اختبر فهمك لمرشحات كالمان، والتحديد الموضعي، وخرائط الشبكات المشغولة.",
    quizModeTitle: "وضع الاختبار التفاعلي",
    quizModeDesc: "أجب عن الأسئلة مع تقييم فوري، وتتبع التقدم، والوقت، وتأثيرات صوتية مدمجة.",
    studyModeTitle: "سطح المذاكرة والتصفح",
    studyModeDesc: "اقرأ جميع الأسئلة مع إجاباتها وتفسيراتها التفصيلية بالسرعة التي تناسبك مع إمكانية البحث الفوري.",
    startBtn: "بدء الاختبار",
    browseBtn: "تصفح الأسئلة",
    statsTitle: "بيانات المحاضرة",
    statQuestions: "إجمالي الأسئلة",
    statDuration: "المدة المستهدفة",
    statDurationVal: "15 دقيقة",
    activeQuestion: "سؤال رقم",
    of: "من أصل",
    backToMenu: "خروج للقائمة",
    explanation: "شرح المفهوم العلمي",
    revealAnswer: "كشف الإجابة",
    next: "التالي",
    prev: "السابق",
    finish: "إنهاء الاختبار",
    searchPlaceholder: "ابحث في الأسئلة (مثال: sonar, kalman, log-odds)...",
    studyTitle: "بطاقات مذاكرة المحاضرة",
    resultTitle: "ملخص الاختبار",
    resultExcellent: "معايرة ممتازة للروبوت! 🤖",
    resultGood: "أداء جيد جدًا! 🦾",
    resultTryAgain: "تحتاج إلى إعادة ضبط وبرمجة! ⚙️",
    score: "النتيجة",
    correct: "الإجابات الصحيحة",
    incorrect: "الإجابات الخاطئة",
    time: "الوقت المستغرق",
    reviewTitle: "مراجعة الأسئلة",
    retakeBtn: "إعادة الاختبار",
    legendCorrect: "صحيح",
    legendIncorrect: "خاطئ",
    legendUnanswered: "لم يُجب عليه",
    showingResults: "عرض",
    questionsFound: "أسئلة تم العثور عليها"
  }
};

// State Manager
const state = {
  currentMode: "dashboard", // dashboard, quiz, study, results
  selectedLectureId: null,  // null (selector), "10", "11"
  language: "en",           // en, ar
  theme: "dark",            // dark, light
  soundEnabled: true,
  currentQuestionIndex: 0,
  quizAnswers: [],          // dynamically sized based on active questions
  secondsElapsed: 0,
  timerInterval: null,
  searchQuery: "",
  audioCtx: null
};

// Helper: Get active questions array
function getQuestions() {
  if (state.selectedLectureId && LECTURES_DATA[state.selectedLectureId]) {
    return LECTURES_DATA[state.selectedLectureId].questions;
  }
  return [];
}

// Web Audio API Sound Synthesizer
function getAudioContext() {
  if (!state.audioCtx) {
    state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (state.audioCtx.state === 'suspended') {
    state.audioCtx.resume();
  }
  return state.audioCtx;
}

function playSound(type) {
  if (!state.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    const now = ctx.currentTime;
    
    if (type === 'success') {
      // Ascending major chord sound (retro gamified success)
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
      osc.frequency.setValueAtTime(1046.50, now + 0.24); // C6
      
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
      
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (type === 'failure') {
      // Descending buzz (retro failure)
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now); // A3
      osc.frequency.linearRampToValueAtTime(110, now + 0.35); // A2
      
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'click') {
      // Subtly high short click
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, now);
      
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      
      osc.start(now);
      osc.stop(now + 0.05);
    }
  } catch (e) {
    console.warn("Sound playback failed: ", e);
  }
}

// Format seconds into MM:SS
function formatTime(secs) {
  const m = Math.floor(secs / 60).toString().padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

// Timer Logic
function startTimer() {
  stopTimer();
  state.secondsElapsed = 0;
  updateTimerUI();
  state.timerInterval = setInterval(() => {
    state.secondsElapsed++;
    updateTimerUI();
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function updateTimerUI() {
  const timerElem = document.getElementById("quiz-timer-text");
  if (timerElem) {
    timerElem.innerText = formatTime(state.secondsElapsed);
  }
}

// Change Theme
function toggleTheme() {
  playSound('click');
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  
  const icon = document.querySelector("#theme-toggle svg path");
  if (state.theme === 'light') {
    // Sun icon path
    icon.setAttribute('d', 'M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.01c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z');
  } else {
    // Moon icon path
    icon.setAttribute('d', 'M12.3 22h-.1c-5.5 0-10-4.5-10-10C2.2 6.8 6.4 2.5 11.8 2c.5-.05 1 .3 1.1.8.1.5-.2 1-.7 1.2-3.8 1.4-6.2 5.1-6.2 9.2 0 4.8 3.9 8.8 8.8 8.8 3.5 0 6.7-2 8.1-5.1.2-.5.8-.8 1.3-.6.5.2.8.7.6 1.3-.9 2.5-2.8 4.6-5.3 5.8-2 .9-4.2 1.3-6.3 1.3z');
  }
}

// Toggle Sound
function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  playSound('click');
  const btn = document.getElementById("sound-toggle");
  const icon = btn.querySelector("svg path");
  if (state.soundEnabled) {
    btn.style.opacity = "1";
    icon.setAttribute('d', 'M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z');
  } else {
    btn.style.opacity = "0.5";
    icon.setAttribute('d', 'M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.21.05-.42.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z');
  }
}

// Toggle Language (EN/AR)
function toggleLanguage() {
  playSound('click');
  state.language = state.language === 'en' ? 'ar' : 'en';
  
  if (state.language === 'ar') {
    document.body.classList.add("rtl");
    document.getElementById("lang-text").innerText = "English";
  } else {
    document.body.classList.remove("rtl");
    document.getElementById("lang-text").innerText = "العربية";
  }
  
  // Re-translate current screen content dynamically
  translateInterface();
  if (state.currentMode === 'dashboard') {
    renderDashboard();
  } else if (state.currentMode === 'quiz') {
    renderQuestion(state.currentQuestionIndex);
  } else if (state.currentMode === 'study') {
    renderStudyDeck();
  } else if (state.currentMode === 'results') {
    renderResults();
  }
}

// Static Text Translation
function translateInterface() {
  const dict = TRANSLATIONS[state.language];
  
  // Header / Common
  document.getElementById("header-title").innerText = dict.welcomeTitle;
  
  if (state.selectedLectureId && LECTURES_DATA[state.selectedLectureId]) {
    const lecture = LECTURES_DATA[state.selectedLectureId];
    document.getElementById("header-subtitle").innerText = state.language === 'ar' ? lecture.titleAr : lecture.titleEn;
  } else {
    document.getElementById("header-subtitle").innerText = state.language === 'ar' ? "تحديد المواقع وبناء الخرائط" : "Localization & Mapping";
  }

  document.getElementById("footer-text").innerHTML = state.language === 'ar' 
    ? 'محرك دراسة الروبوتات المتميز © 2026'
    : 'Premium Robotics Study Engine &copy; 2026';
}

// Switch Mode
function switchMode(newMode) {
  playSound('click');
  
  // Clean up timers if moving away from quiz
  if (state.currentMode === 'quiz' && newMode !== 'quiz') {
    stopTimer();
  }

  state.currentMode = newMode;
  
  // Toggle Visibility
  document.getElementById("dashboard-section").style.display = newMode === 'dashboard' ? 'grid' : 'none';
  document.getElementById("quiz-section").style.display = newMode === 'quiz' ? 'grid' : 'none';
  document.getElementById("study-section").style.display = newMode === 'study' ? 'block' : 'none';
  document.getElementById("results-section").style.display = newMode === 'results' ? 'flex' : 'none';

  // Render view-specific content
  if (newMode === 'dashboard') {
    renderDashboard();
  } else if (newMode === 'quiz') {
    startQuiz();
  } else if (newMode === 'study') {
    renderStudyDeck();
  } else if (newMode === 'results') {
    renderResults();
  }
}

// Lecture Selection Logic
function selectLecture(id) {
  playSound('click');
  state.selectedLectureId = id;
  translateInterface();
  renderDashboard();
}

function clearSelectedLecture() {
  playSound('click');
  state.selectedLectureId = null;
  translateInterface();
  renderDashboard();
}

// View Renders
function renderDashboard() {
  const dict = TRANSLATIONS[state.language];
  const container = document.getElementById("dashboard-section");
  
  // 1. Selector view if no lecture selected
  if (state.selectedLectureId === null) {
    let cardsHTML = '';
    Object.keys(LECTURES_DATA).forEach(id => {
      const lecture = LECTURES_DATA[id];
      const title = state.language === 'ar' ? lecture.titleAr : lecture.titleEn;
      const desc = state.language === 'ar' ? lecture.descAr : lecture.descEn;
      
      cardsHTML += `
        <div class="mode-card" onclick="selectLecture('${id}')">
          <div class="mode-icon">
            <svg viewBox="0 0 24 24"><path d="M12 11.55C9.64 9.35 6.48 8 3 8v11c3.48 0 6.64 1.35 9 3.55 2.36-2.2 5.52-3.55 9-3.55V8c-3.48 0-6.64 1.35-9 3.55zM12 8c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3z"/></svg>
          </div>
          <div class="mode-info">
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>
        </div>
      `;
    });

    container.innerHTML = `
      <div class="welcome-text" style="grid-column: 1 / -1; text-align: center; max-width: 800px; margin: 0 auto;">
        <h2>${state.language === 'ar' ? 'اختر <span>محاضرة</span> للمذاكرة' : 'Select a <span>Lecture</span> to Study'}</h2>
        <p style="margin-bottom: 2rem;">${state.language === 'ar' ? 'اختر أحد الفصول الدراسية للبدء في الاختبار أو مراجعة الأسئلة وتفسيراتها.' : 'Choose one of the modules below to start the interactive test or review the study cards.'}</p>
        <div class="mode-cards" style="max-width: 600px; margin: 0 auto; width: 100%;">
          ${cardsHTML}
        </div>
      </div>
    `;
    return;
  }

  // 2. Dashboard view for selected lecture
  const lecture = LECTURES_DATA[state.selectedLectureId];
  const title = state.language === 'ar' ? lecture.titleAr : lecture.titleEn;
  const desc = state.language === 'ar' ? lecture.descAr : lecture.descEn;
  const questionsCount = lecture.questions.length;
  
  container.innerHTML = `
    <div class="welcome-text">
      <button class="btn-secondary" onclick="clearSelectedLecture()" style="margin-bottom: 1.5rem; padding: 0.5rem 1rem; font-size: 0.85rem; border-radius: 8px; display: inline-flex; align-items: center; gap: 0.5rem;">
        <span>${state.language === 'ar' ? '←' : '←'}</span>
        <span>${state.language === 'ar' ? 'تغيير المحاضرة' : 'Change Lecture'}</span>
      </button>
      <h2>${state.language === 'ar' ? 'استعد لمذاكرة <span>' + title.split(':')[0] + '</span>' : 'Master <span>' + title.split(':')[0] + '</span>'}</h2>
      <p style="margin-top: 0.5rem; color: var(--text-secondary);">${desc}</p>
      
      <div class="dashboard-stats" style="margin-top: 1.5rem;">
        <h4 style="color: var(--text-primary); margin-bottom: 0.5rem;">${dict.statsTitle}</h4>
        <div class="stat-item">
          <div class="stat-num">${questionsCount}</div>
          <div class="stat-lbl">${dict.statQuestions}</div>
        </div>
        <div class="stat-item">
          <div class="stat-num">15</div>
          <div class="stat-lbl">${dict.statDuration}</div>
        </div>
      </div>
    </div>
    
    <div class="mode-cards">
      <div class="mode-card" onclick="switchMode('quiz')">
        <div class="mode-icon">
          <svg viewBox="0 0 24 24"><path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/></svg>
        </div>
        <div class="mode-info">
          <h3>${dict.quizModeTitle}</h3>
          <p>${dict.quizModeDesc}</p>
        </div>
      </div>
      
      <div class="mode-card" onclick="switchMode('study')">
        <div class="mode-icon">
          <svg viewBox="0 0 24 24"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H8V4h12v12z"/></svg>
        </div>
        <div class="mode-info">
          <h3>${dict.studyModeTitle}</h3>
          <p>${dict.studyModeDesc}</p>
        </div>
      </div>
    </div>
  `;
}

function startQuiz() {
  const activeQuestions = getQuestions();
  state.currentQuestionIndex = 0;
  state.quizAnswers = Array(activeQuestions.length).fill(null);
  startTimer();
  renderQuestion(0);
}

function renderQuestion(index) {
  state.currentQuestionIndex = index;
  const activeQuestions = getQuestions();
  const questionData = activeQuestions[index];
  const dict = TRANSLATIONS[state.language];
  
  if (!questionData) return;

  // Progress Bar
  const pct = ((index + 1) / activeQuestions.length) * 100;
  document.getElementById("quiz-progress-fill").style.width = `${pct}%`;
  
  // Question Stats Info
  document.getElementById("quiz-progress-text").innerText = `${dict.activeQuestion} ${index + 1} ${dict.of} ${activeQuestions.length}`;
  
  // Question Body
  const card = document.getElementById("quiz-question-card");
  card.className = "question-card"; // Reset animation
  void card.offsetWidth; // Trigger reflow to restart animation
  card.classList.add("slideIn");
  
  const savedAnswer = state.quizAnswers[index];
  const hasAnswered = savedAnswer !== null;

  let optionsHTML = '';
  Object.keys(questionData.options).forEach(key => {
    let statusClass = '';
    let iconHTML = '';
    
    if (hasAnswered) {
      if (key === questionData.answer) {
        // Highlight correct option in green
        statusClass = 'correct disabled';
        iconHTML = `<span class="option-status-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg></span>`;
      } else if (key === savedAnswer.selected && !savedAnswer.isCorrect) {
        // Highlight chosen wrong answer in red
        statusClass = 'incorrect disabled';
        iconHTML = `<span class="option-status-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/></svg></span>`;
      } else {
        statusClass = 'disabled';
      }
    }
    
    optionsHTML += `
      <button class="option-btn ${statusClass}" onclick="selectOption('${key}')" ${hasAnswered ? 'disabled' : ''}>
        <span class="option-letter">${key}</span>
        <span class="option-text">${questionData.options[key]}</span>
        ${iconHTML}
      </button>
    `;
  });

  // Check if explanation needs display
  let explanationHTML = '';
  if (hasAnswered) {
    explanationHTML = `
      <div class="explanation-box">
        <div class="explanation-title">
          <span>🧠</span> ${dict.explanation}
        </div>
        <div class="explanation-desc">${questionData.explanation}</div>
      </div>
    `;
  }

  card.innerHTML = `
    <div class="question-text">${questionData.question}</div>
    <div class="options-list">
      ${optionsHTML}
    </div>
    ${explanationHTML}
  `;

  // Action Buttons
  const actionContainer = document.getElementById("quiz-action-buttons");
  const isLast = index === activeQuestions.length - 1;
  
  actionContainer.innerHTML = `
    <button class="btn-secondary" onclick="switchMode('dashboard')">${dict.backToMenu}</button>
    <div style="display:flex; gap: 0.75rem;">
      <button class="btn-secondary" onclick="navigateQuiz(-1)" ${index === 0 ? 'disabled' : ''}>
        ${state.language === 'ar' ? '→' : '←'} ${dict.prev}
      </button>
      <button class="btn-primary" onclick="${isLast ? 'finishQuiz()' : 'navigateQuiz(1)'}" ${!hasAnswered ? 'disabled' : ''}>
        ${isLast ? dict.finish : dict.next} ${state.language === 'ar' ? '←' : '→'}
      </button>
    </div>
  `;

  renderQuizGrid();
}

function selectOption(key) {
  const index = state.currentQuestionIndex;
  const activeQuestions = getQuestions();
  const questionData = activeQuestions[index];
  
  if (state.quizAnswers[index] !== null) return; // Already answered
  
  const isCorrect = key === questionData.answer;
  state.quizAnswers[index] = {
    selected: key,
    isCorrect: isCorrect
  };
  
  if (isCorrect) {
    playSound('success');
  } else {
    playSound('failure');
  }
  
  // Re-render current question to show feedback details
  renderQuestion(index);
}

function navigateQuiz(dir) {
  playSound('click');
  const activeQuestions = getQuestions();
  const nextIdx = state.currentQuestionIndex + dir;
  if (nextIdx >= 0 && nextIdx < activeQuestions.length) {
    renderQuestion(nextIdx);
  }
}

function renderQuizGrid() {
  const container = document.getElementById("quiz-dots-grid");
  if (!container) return;
  
  const activeQuestions = getQuestions();
  let gridHTML = '';
  activeQuestions.forEach((q, index) => {
    const ans = state.quizAnswers[index];
    let gridClass = '';
    
    if (index === state.currentQuestionIndex) {
      gridClass = 'active';
    } else if (ans !== null) {
      gridClass = ans.isCorrect ? 'correct' : 'incorrect';
    }
    
    gridHTML += `
      <div class="grid-dot ${gridClass}" onclick="jumpToQuestion(${index})">
        ${index + 1}
      </div>
    `;
  });
  
  const dict = TRANSLATIONS[state.language];
  container.innerHTML = `
    <h3 class="nav-panel-title">${state.language === 'ar' ? 'خريطة الأسئلة' : 'Quiz Grid Map'}</h3>
    <div class="grid-wrapper" style="grid-template-columns: repeat(${activeQuestions.length > 32 ? 5 : 4}, 1fr);">
      ${gridHTML}
    </div>
    <div class="grid-legend">
      <div class="legend-item">
        <span class="legend-color correct"></span>
        <span>${dict.legendCorrect}</span>
      </div>
      <div class="legend-item">
        <span class="legend-color incorrect"></span>
        <span>${dict.legendIncorrect}</span>
      </div>
      <div class="legend-item">
        <span class="legend-color unanswered"></span>
        <span>${dict.legendUnanswered}</span>
      </div>
    </div>
  `;
}

function jumpToQuestion(idx) {
  playSound('click');
  renderQuestion(idx);
}

function finishQuiz() {
  playSound('success');
  stopTimer();
  switchMode('results');
}

// Study Deck Renders
function renderStudyDeck() {
  const dict = TRANSLATIONS[state.language];
  const studySection = document.getElementById("study-section");
  
  studySection.innerHTML = `
    <div class="study-header">
      <div class="study-title-row">
        <h2 style="font-size: 1.8rem;">${dict.studyTitle}</h2>
        <button class="btn-secondary" onclick="switchMode('dashboard')">${dict.backToMenu}</button>
      </div>
      <div class="search-box">
        <span class="search-icon">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </span>
        <input type="text" class="search-input" id="study-search-input" placeholder="${dict.searchPlaceholder}" oninput="handleSearch(this.value)" value="${state.searchQuery}">
      </div>
      <div id="search-counter" style="font-size: 0.9rem; color: var(--text-secondary);"></div>
    </div>
    <div class="study-list" id="study-cards-list"></div>
  `;
  
  renderFilteredStudyCards();
}

function renderFilteredStudyCards() {
  const listContainer = document.getElementById("study-cards-list");
  const counterContainer = document.getElementById("search-counter");
  const dict = TRANSLATIONS[state.language];
  const activeQuestions = getQuestions();
  
  const query = state.searchQuery.toLowerCase().trim();
  const filtered = activeQuestions.filter(q => {
    return q.question.toLowerCase().includes(query) || 
           q.explanation.toLowerCase().includes(query) ||
           Object.values(q.options).some(opt => opt.toLowerCase().includes(query));
  });

  counterContainer.innerText = `${dict.showingResults} ${filtered.length} / ${activeQuestions.length} ${dict.questionsFound}`;

  if (filtered.length === 0) {
    listContainer.innerHTML = `
      <div style="text-align: center; padding: 3rem 0; color: var(--text-muted);">
        <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">🔍</span>
        No matching questions found. Try search query adjustment.
      </div>
    `;
    return;
  }

  let listHTML = '';
  filtered.forEach(q => {
    let optionsHTML = '';
    Object.keys(q.options).forEach(key => {
      const isCorrect = key === q.answer;
      optionsHTML += `
        <div class="study-opt ${isCorrect ? 'correct' : ''}">
          <span class="option-letter" style="color: ${isCorrect ? '#fff' : 'var(--accent-secondary)'}">${key}</span>
          <span>${q.options[key]}</span>
          ${isCorrect ? '<span>✅</span>' : ''}
        </div>
      `;
    });

    listHTML += `
      <div class="study-card">
        <div class="study-q-text">
          <span>${q.id}.</span>
          <div>${q.question}</div>
        </div>
        <div class="study-options-grid">
          ${optionsHTML}
        </div>
        <div class="explanation-box" style="margin-top: 0.5rem; background: rgba(16, 185, 129, 0.03); border-color: var(--color-correct)">
          <div class="explanation-title" style="color: var(--color-correct)">
            <span>💡</span> ${dict.explanation}
          </div>
          <div class="explanation-desc">${q.explanation}</div>
        </div>
      </div>
    `;
  });

  listContainer.innerHTML = listHTML;
}

function handleSearch(val) {
  state.searchQuery = val;
  renderFilteredStudyCards();
}

// Results Section Render
function renderResults() {
  const dict = TRANSLATIONS[state.language];
  const container = document.getElementById("results-section");
  const activeQuestions = getQuestions();
  
  // Calculate Scores
  let correctCount = 0;
  let incorrectCount = 0;
  state.quizAnswers.forEach(ans => {
    if (ans !== null) {
      if (ans.isCorrect) correctCount++;
      else incorrectCount++;
    }
  });

  const total = activeQuestions.length;
  const percentage = Math.round((correctCount / total) * 100);
  
  // Dash offset calculations
  // Circumference = 2 * PI * r = 2 * 3.14159 * 70 = ~440
  const circ = 440;
  const dashoffset = circ - (percentage / 100) * circ;
  
  // Feedback based on score
  let feedTitle = '';
  let feedDesc = '';
  
  if (percentage >= 85) {
    feedTitle = dict.resultExcellent;
    feedDesc = state.language === 'ar' 
      ? 'لقد أظهرت فهماً ممتازاً لنظريات هذا القسم الدراسي وعمليات التقدير والاحتمالات.'
      : 'You have demonstrated absolute mastery of the concepts and mathematical updates for this module.';
  } else if (percentage >= 60) {
    feedTitle = dict.resultGood;
    feedDesc = state.language === 'ar'
      ? 'أداء رائع! بعض الأخطاء البسيطة. يمكنك المراجعة والوصول للدرجة النهائية بسهولة.'
      : 'Great job! A few minor errors. Review the answers below to reach 100% accuracy.';
  } else {
    feedTitle = dict.resultTryAgain;
    feedDesc = state.language === 'ar'
      ? 'يتطلب هذا الفصل الدراسي المزيد من الدراسة والمراجعة للتفاصيل الرياضية للمعادلات.'
      : 'This module requires sound conceptual calibration. Review the explanation cards and try again!';
  }

  // Detailed Review Generation
  let reviewHTML = '';
  activeQuestions.forEach((q, idx) => {
    const ans = state.quizAnswers[idx];
    const isRight = ans && ans.isCorrect;
    
    reviewHTML += `
      <div class="review-item ${isRight ? 'right' : 'wrong'}">
        <div class="review-question">
          <span>${q.id}.</span> ${q.question}
        </div>
        <div class="review-answer-status">
          ${!isRight && ans ? `<span class="your-ans">❌ ${state.language === 'ar' ? 'إجابتك' : 'Your Answer'}: ${ans.selected}) ${q.options[ans.selected]}</span>` : ''}
          <span class="correct-ans">✅ ${state.language === 'ar' ? 'الإجابة الصحيحة' : 'Correct Answer'}: ${q.answer}) ${q.options[q.answer]}</span>
        </div>
        <div class="explanation-box" style="margin-top: 0.5rem; padding: 0.75rem;">
          <div class="explanation-desc" style="font-size: 0.85rem;">${q.explanation}</div>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <div class="results-view">
      <div class="progress-ring-container">
        <svg class="progress-ring" width="160" height="160">
          <defs>
            <linearGradient id="cyan-purple-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="var(--accent-secondary)" />
              <stop offset="100%" stop-color="var(--accent-primary)" />
            </linearGradient>
          </defs>
          <circle class="progress-ring-circle-bg" cx="80" cy="80" r="70" />
          <circle class="progress-ring-circle" id="result-progress-circle" cx="80" cy="80" r="70" style="stroke-dashoffset: 440;"/>
        </svg>
        <div class="progress-score-text">
          <span class="score-pct">${percentage}%</span>
          <span class="score-fraction">${correctCount}/${total}</span>
        </div>
      </div>
      
      <h2 class="results-feedback-title">${feedTitle}</h2>
      <p class="results-feedback-desc">${feedDesc}</p>
      
      <div class="results-stats-row">
        <div class="results-stat-card">
          <span class="val correct">${correctCount}</span>
          <span class="lbl">${dict.correct}</span>
        </div>
        <div class="results-stat-card">
          <span class="val incorrect">${incorrectCount}</span>
          <span class="lbl">${dict.incorrect}</span>
        </div>
        <div class="results-stat-card">
          <span class="val time">${formatTime(state.secondsElapsed)}</span>
          <span class="lbl">${dict.time}</span>
        </div>
      </div>
      
      <div style="display: flex; gap: 1rem; margin-bottom: 3rem;">
        <button class="btn-primary" onclick="switchMode('quiz')">${dict.retakeBtn}</button>
        <button class="btn-secondary" onclick="switchMode('dashboard')">${dict.backToMenu}</button>
      </div>
      
      <div class="results-review-container">
        <h3 class="results-review-title">🔍 ${dict.reviewTitle}</h3>
        ${reviewHTML}
      </div>
    </div>
  `;

  // Animate SVG stroke offset after DOM insertion
  setTimeout(() => {
    const circle = document.getElementById("result-progress-circle");
    if (circle) {
      circle.style.strokeDashoffset = dashoffset;
    }
  }, 100);
}

// Initial System Entry
function init() {
  // Translate labels to default lang
  translateInterface();
  renderDashboard();
  
  // Set up settings triggers
  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
  document.getElementById("sound-toggle").addEventListener("click", toggleSound);
  document.getElementById("lang-toggle").addEventListener("click", toggleLanguage);
}

// Listen for keyboard navigations in Quiz Mode
window.addEventListener("keydown", (e) => {
  if (state.currentMode !== 'quiz') return;
  if (e.key === 'ArrowLeft') {
    if (state.language === 'ar') navigateQuiz(1);
    else navigateQuiz(-1);
  } else if (e.key === 'ArrowRight') {
    if (state.language === 'ar') navigateQuiz(-1);
    else navigateQuiz(1);
  }
});

// Launch!
window.addEventListener("DOMContentLoaded", init);
