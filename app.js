/**
 * QuizQuest Main Application Logic
 * Coordinates screens, state changes, timers, scoring, builder, and local storage.
 */

const QuizApp = {
  // Application State
  state: {
    user: null, // { username, avatar }
    stats: null, // { totalScore, quizzesPlayed, highestStreak }
    activeScreen: "screen-welcome",
    
    // Active Game Parameters
    currentGame: {
      category: "", // 'tech', 'science', etc. or custom ID
      categoryTitle: "",
      mode: "classic", // 'classic', 'time-attack', 'sudden-death'
      difficulty: "all", // 'all', 'easy', 'medium', 'hard'
      questions: [], // Shuffled pool of active questions
      currentIndex: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      totalCorrect: 0,
      answersHistory: [], // Details of answers for review
      
      // Timers
      timeLeft: 15,
      timerInterval: null,
      questionStartTime: 0,
      totalTimeSpent: 0
    }
  },

  // DOM Elements cache
  el: {},

  /**
   * Run initialization on script load
   */
  init() {
    this.cacheElements();
    this.bindEvents();
    this.initializeTheme();
    this.loadUserProfile();
    this.checkActiveSessionRecovery();
  },

  /**
   * Cache DOM references for performance
   */
  cacheElements() {
    const ids = [
      // Screens
      "screen-welcome", "screen-lobby", "screen-game", "screen-results", 
      "screen-leaderboards", "screen-creator", "screen-custom-quizzes",
      // App header
      "sound-toggle-btn", "theme-toggle-btn", "header-profile", 
      "header-avatar-slot", "header-name-slot", "header-logo-btn",
      // Profile form
      "profile-form", "username-input",
      // Stats
      "stats-xp", "stats-played", "stats-streak",
      // Lobby selectors
      "category-list-container", "start-game-btn", 
      "lobby-go-creator-btn", "lobby-go-leaderboards-btn",
      "lobby-leaderboard-preview-list", "view-custom-quizzes-btn",
      "diff-selector-wrapper",
      // Active gameplay
      "game-status-progress", "game-status-score", "streak-indicator", "streak-counter-val",
      "timer-box", "timer-progress-ring", "timer-time-left",
      "question-card-box", "q-meta-category", "q-meta-diff", "q-text",
      "answers-container", "game-quit-btn", "game-feedback-text", "game-next-btn",
      // Results
      "res-score", "res-accuracy", "res-time", "res-streak",
      "result-greeting-badge", "result-title", "result-subtitle",
      "leaderboard-status-msg", "result-restart-btn", "result-lobby-btn",
      "review-questions-list",
      // Leaderboard
      "filter-category", "filter-mode", "leaderboard-clear-btn", 
      "leaderboard-back-btn", "leaderboard-table-rows", "leaderboard-empty-state",
      // Custom Creator
      "creator-back-btn", "quiz-builder-form", "creator-quiz-title", "creator-quiz-desc",
      "creator-questions-container", "creator-add-question-btn", "creator-save-btn",
      // Custom Quizzes Lobby
      "custom-go-creator-btn", "custom-back-btn", "custom-quizzes-grid-list",
      "custom-quizzes-empty-state", "custom-empty-create-btn"
    ];

    ids.forEach(id => {
      this.el[id] = document.getElementById(id);
      if (!this.el[id]) {
        console.warn(`Element with ID "${id}" was not found in index.html.`);
      }
    });
  },

  /**
   * Attach interactive event listeners
   */
  bindEvents() {
    // Logo redirect
    this.el["header-logo-btn"].addEventListener("click", () => {
      if (this.state.user) {
        this.stopTimers();
        this.navigateTo("screen-lobby");
      }
    });

    // Sound Toggle
    this.el["sound-toggle-btn"].addEventListener("click", () => {
      const isSoundEnabled = window.QuizAudio.toggle();
      this.updateAudioIcons(isSoundEnabled);
      window.QuizAudio.playClick();
    });

    // Theme Toggle
    this.el["theme-toggle-btn"].addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", nextTheme);
      localStorage.setItem("quiz_quest_theme", nextTheme);
      this.updateThemeIcons(nextTheme);
      window.QuizAudio.playClick();
    });

    // Welcome Profile Setup
    this.el["profile-form"].addEventListener("submit", (e) => {
      e.preventDefault();
      const name = this.el["username-input"].value.trim();
      const avatarInput = document.querySelector('input[name="avatar-choice"]:checked');
      const avatar = avatarInput ? avatarInput.value : "brain";
      
      if (name.length >= 2) {
        window.QuizAudio.init(); // Init on user gesture
        window.QuizAudio.playClick();
        
        window.QuizStorage.saveProfile(name, avatar);
        this.loadUserProfile();
        this.navigateTo("screen-lobby");
      }
    });

    // Lobby Navigation & Triggers
    this.el["start-game-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.startSelectedQuiz();
    });

    this.el["lobby-go-creator-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.openQuizCreator();
    });

    this.el["lobby-go-leaderboards-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.navigateTo("screen-leaderboards");
      this.loadLeaderboardTable();
    });

    this.el["view-custom-quizzes-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.navigateTo("screen-custom-quizzes");
      this.loadCustomQuizzesLobby();
    });

    // Game Mode toggles (Classic vs Time-Attack vs Sudden Death)
    const modeInputs = document.querySelectorAll('input[name="game-mode"]');
    modeInputs.forEach(input => {
      input.addEventListener("change", (e) => {
        window.QuizAudio.playClick();
        if (e.target.value === "time-attack") {
          this.el["diff-selector-wrapper"].classList.add("hidden");
        } else {
          this.el["diff-selector-wrapper"].classList.remove("hidden");
        }
      });
    });

    // Gameplay Screen Triggers
    this.el["game-quit-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      if (confirm("Are you sure you want to quit this quiz? All current progress will be lost.")) {
        this.stopTimers();
        window.QuizStorage.clearActiveSession();
        this.navigateTo("screen-lobby");
      }
    });

    this.el["game-next-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.goToNextQuestion();
    });

    // Answer click handler (using event delegation)
    this.el["answers-container"].addEventListener("click", (e) => {
      const btn = e.target.closest(".answer-option-btn");
      if (btn && !btn.disabled) {
        const selectedIndex = parseInt(btn.getAttribute("data-index"));
        this.handleAnswerSelection(selectedIndex);
      }
    });

    // Results screen actions
    this.el["result-restart-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.restartQuiz();
    });

    this.el["result-lobby-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.navigateTo("screen-lobby");
    });

    // Leaderboard actions & filters
    this.el["leaderboard-back-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.navigateTo("screen-lobby");
    });

    this.el["filter-category"].addEventListener("change", () => {
      window.QuizAudio.playClick();
      this.loadLeaderboardTable();
    });

    this.el["filter-mode"].addEventListener("change", () => {
      window.QuizAudio.playClick();
      this.loadLeaderboardTable();
    });

    this.el["leaderboard-clear-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      if (confirm("Are you sure you want to permanently clear the high scores?")) {
        window.QuizStorage.clearLeaderboard();
        this.loadLeaderboardTable();
        this.loadLobbyLeaderboardPreview();
      }
    });

    // Creator screen actions
    this.el["creator-back-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.navigateTo("screen-lobby");
    });

    this.el["creator-add-question-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.addQuestionFormRow();
    });

    this.el["quiz-builder-form"].addEventListener("submit", (e) => {
      e.preventDefault();
      this.saveCustomQuizFromForm();
    });

    // Custom Quizzes screen actions
    this.el["custom-back-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.navigateTo("screen-lobby");
    });

    this.el["custom-go-creator-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.openQuizCreator();
    });

    this.el["custom-empty-create-btn"].addEventListener("click", () => {
      window.QuizAudio.playClick();
      this.openQuizCreator();
    });
  },

  /**
   * Router function to switch between views
   */
  navigateTo(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll(".screen");
    screens.forEach(s => s.classList.remove("active"));
    
    // Show active screen
    const target = this.el[screenId];
    if (target) {
      target.classList.add("active");
      this.state.activeScreen = screenId;
      window.scrollTo(0, 0);
    }

    // Refresh lobby stats if heading back to lobby
    if (screenId === "screen-lobby") {
      this.loadUserProfile();
    }
  },

  /**
   * Initialize Theme settings
   */
  initializeTheme() {
    const savedTheme = localStorage.getItem("quiz_quest_theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    this.updateThemeIcons(savedTheme);
    this.updateAudioIcons(window.QuizAudio.enabled);
  },

  updateThemeIcons(theme) {
    if (theme === "dark") {
      this.el["theme-toggle-btn"].querySelector(".icon-sun").classList.add("hidden");
      this.el["theme-toggle-btn"].querySelector(".icon-moon").classList.remove("hidden");
    } else {
      this.el["theme-toggle-btn"].querySelector(".icon-sun").classList.remove("hidden");
      this.el["theme-toggle-btn"].querySelector(".icon-moon").classList.add("hidden");
    }
  },

  updateAudioIcons(enabled) {
    if (enabled) {
      this.el["sound-toggle-btn"].querySelector(".icon-unmuted").classList.remove("hidden");
      this.el["sound-toggle-btn"].querySelector(".icon-muted").classList.add("hidden");
    } else {
      this.el["sound-toggle-btn"].querySelector(".icon-unmuted").classList.add("hidden");
      this.el["sound-toggle-btn"].querySelector(".icon-muted").classList.remove("hidden");
    }
  },

  /**
   * Load user details from storage or force welcome
   */
  loadUserProfile() {
    const profile = window.QuizStorage.getProfile();
    if (profile) {
      this.state.user = profile;
      
      // Update header widgets
      this.el["header-profile"].classList.remove("hidden");
      this.el["header-avatar-slot"].textContent = this.getAvatarEmoji(profile.avatar);
      this.el["header-name-slot"].textContent = profile.username;
      
      // Load user statistics
      this.state.stats = window.QuizStorage.getUserStats();
      this.el["stats-xp"].textContent = this.state.stats.totalScore.toLocaleString();
      this.el["stats-played"].textContent = this.state.stats.quizzesPlayed;
      this.el["stats-streak"].textContent = this.state.stats.highestStreak;
      
      // Populate category cards and preview leaderboard
      this.renderCategorySelectionCards();
      this.loadLobbyLeaderboardPreview();
      
      if (this.state.activeScreen === "screen-welcome") {
        this.navigateTo("screen-lobby");
      }
    } else {
      this.navigateTo("screen-welcome");
    }
  },

  /**
   * Map avatar key to emoji symbol
   */
  getAvatarEmoji(key) {
    const mapping = {
      brain: "🧠",
      rocket: "🚀",
      crown: "👑",
      gamepad: "🎮",
      wizard: "🧙‍♂️",
      scholar: "🎓"
    };
    return mapping[key] || "🧠";
  },

  /**
   * Render category cards (built-in + custom quizzes)
   */
  renderCategorySelectionCards() {
    const container = this.el["category-list-container"];
    container.innerHTML = ""; // Clear
    
    // 1. Built-in categories
    Object.keys(window.QUIZ_QUESTIONS).forEach((key, index) => {
      const cat = window.QUIZ_QUESTIONS[key];
      const card = this.createCategoryCardHtml(key, cat.title, cat.icon, cat.description, index === 0);
      container.appendChild(card);
    });

    // 2. Custom quizzes header/entries if any
    const customs = window.QuizStorage.getCustomQuizzes();
    if (customs.length > 0) {
      customs.forEach(quiz => {
        const card = this.createCategoryCardHtml(
          quiz.id, 
          quiz.title, 
          "📁", 
          `Custom quiz created by you. (${quiz.questions.length} questions)`,
          false
        );
        container.appendChild(card);
      });
    }
  },

  createCategoryCardHtml(id, title, icon, description, checked) {
    const label = document.createElement("label");
    label.className = "category-card";
    
    label.innerHTML = `
      <input type="radio" name="quiz-category" value="${id}" ${checked ? 'checked' : ''}>
      <div class="category-box glass-card">
        <div class="category-icon-wrapper">${icon}</div>
        <h3>${title}</h3>
        <p>${description}</p>
      </div>
    `;
    return label;
  },

  /**
   * Load Quick preview leaderboard on lobby sidebar
   */
  loadLobbyLeaderboardPreview() {
    const container = this.el["lobby-leaderboard-preview-list"];
    container.innerHTML = "";
    
    const board = window.QuizStorage.getLeaderboard();
    if (board.length === 0) {
      container.innerHTML = `<li class="empty-list-msg">No highscores yet. Be the first!</li>`;
      return;
    }

    // Load top 5
    board.slice(0, 5).forEach((entry, idx) => {
      const li = document.createElement("li");
      li.className = `rank-${idx + 1}`;
      li.innerHTML = `
        <span class="quick-rank-slot">${idx + 1}</span>
        <span class="quick-user-info">
          <span>${this.getAvatarEmoji(entry.avatar)}</span>
          <span>${entry.username}</span>
        </span>
        <span class="quick-score-val">${entry.score.toLocaleString()}</span>
      `;
      container.appendChild(li);
    });
  },

  /**
   * Lobby session checking: resumes an active quiz session if page refreshed
   */
  checkActiveSessionRecovery() {
    const session = window.QuizStorage.getActiveSession();
    if (session) {
      // Create a recovery banner dynamically at the top of the lobby screen
      const banner = document.createElement("div");
      banner.id = "session-recovery-banner";
      banner.className = "glass-card alert-banner";
      banner.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px 24px;
        margin-bottom: 24px;
        border-color: var(--accent);
        background: var(--accent-glow);
        animation: popIn 0.3s ease;
      `;
      
      const content = document.createElement("div");
      content.innerHTML = `
        <strong style="color:var(--text-primary);">⚡ Active Game Found</strong>
        <p style="font-size:0.85rem; color:var(--text-secondary); margin-top:4px;">
          You have an unfinished game of <strong>${session.categoryTitle}</strong> (${session.mode} mode).
        </p>
      `;
      
      const actions = document.createElement("div");
      actions.style.display = "flex";
      actions.style.gap = "10px";
      
      const resumeBtn = document.createElement("button");
      resumeBtn.className = "btn btn-primary btn-sm";
      resumeBtn.textContent = "Resume";
      resumeBtn.addEventListener("click", () => {
        window.QuizAudio.playClick();
        this.resumeQuizSession(session);
        banner.remove();
      });
      
      const discardBtn = document.createElement("button");
      discardBtn.className = "btn btn-secondary btn-sm";
      discardBtn.textContent = "Discard";
      discardBtn.addEventListener("click", () => {
        window.QuizAudio.playClick();
        window.QuizStorage.clearActiveSession();
        banner.remove();
      });
      
      actions.appendChild(resumeBtn);
      actions.appendChild(discardBtn);
      
      banner.appendChild(content);
      banner.appendChild(actions);
      
      // Insert right above the main configuration options on the lobby screen
      const main = this.el["screen-lobby"].querySelector(".lobby-main-configs");
      main.insertBefore(banner, main.firstChild);
    }
  },

  /**
   * Resumes session state from object
   */
  resumeQuizSession(session) {
    this.state.currentGame = session;
    this.navigateTo("screen-game");
    this.renderCurrentQuestion();
    this.startTimerForQuestion();
  },

  /**
   * Start selected quiz session
   */
  startSelectedQuiz() {
    const selectedCategory = document.querySelector('input[name="quiz-category"]:checked');
    if (!selectedCategory) {
      alert("Please select a category first!");
      return;
    }
    const catId = selectedCategory.value;

    const selectedMode = document.querySelector('input[name="game-mode"]:checked');
    const mode = selectedMode ? selectedMode.value : "classic";

    const selectedDiff = document.querySelector('input[name="difficulty"]:checked');
    const diff = selectedDiff ? selectedDiff.value : "all";

    // 1. Gather pool of questions
    let pool = [];
    let title = "";
    
    // Check built-in questions
    if (window.QUIZ_QUESTIONS[catId]) {
      pool = [...window.QUIZ_QUESTIONS[catId].questions];
      title = window.QUIZ_QUESTIONS[catId].title;
    } else {
      // Check custom quizzes
      const custom = window.QuizStorage.getCustomQuizById(catId);
      if (custom) {
        pool = [...custom.questions];
        title = custom.title;
      }
    }

    if (pool.length === 0) {
      alert("This category has no questions!");
      return;
    }

    // 2. Filter by difficulty if needed (Classic/Sudden Death only, Time Attack mixes all)
    if (mode !== "time-attack" && diff !== "all") {
      pool = pool.filter(q => q.difficulty === diff);
      if (pool.length === 0) {
        alert(`No questions found in this category matching difficulty: ${diff}!`);
        return;
      }
    }

    // 3. Shuffle pool
    this.shuffleArray(pool);

    // 4. Slice to set limit
    if (mode === "classic") {
      // Limit to 10 questions max
      pool = pool.slice(0, 10);
    } else if (mode === "sudden-death") {
      // Play all matching, or cap at 30
      pool = pool.slice(0, 30);
    } else {
      // Time attack - we can cycle them or play as many as possible
      pool = pool.slice(0, 40); 
    }

    // 5. Initialize current game state
    this.state.currentGame = {
      category: catId,
      categoryTitle: title,
      mode: mode,
      difficulty: diff,
      questions: pool,
      currentIndex: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      totalCorrect: 0,
      answersHistory: [],
      timeLeft: mode === "time-attack" ? 60 : 15,
      timerInterval: null,
      questionStartTime: Date.now(),
      totalTimeSpent: 0
    };

    // Save initial session
    window.QuizStorage.saveActiveSession(this.state.currentGame);

    // Switch screen and begin
    this.navigateTo("screen-game");
    this.renderCurrentQuestion();
    this.startTimerForQuestion();
  },

  /**
   * Helper to shuffle array elements (Fisher-Yates shuffle)
   */
  shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  },

  /**
   * Render active question
   */
  renderCurrentQuestion() {
    const game = this.state.currentGame;
    const q = game.questions[game.currentIndex];
    
    // Update progress stats
    if (game.mode === "classic") {
      this.el["game-status-progress"].textContent = `Question ${game.currentIndex + 1} of ${game.questions.length}`;
    } else if (game.mode === "time-attack") {
      this.el["game-status-progress"].textContent = `Time Attack (Q ${game.currentIndex + 1})`;
    } else {
      this.el["game-status-progress"].textContent = `Sudden Death (Q ${game.currentIndex + 1})`;
    }

    this.el["game-status-score"].textContent = game.score;

    // Display streak fire badge if streak is >= 2
    if (game.streak >= 2) {
      this.el["streak-indicator"].classList.remove("hidden");
      this.el["streak-counter-val"].textContent = game.streak;
    } else {
      this.el["streak-indicator"].classList.add("hidden");
    }

    // Meta details
    this.el["q-meta-category"].textContent = game.categoryTitle;
    this.el["q-meta-diff"].textContent = q.difficulty;
    
    // Difficulty tag styling
    this.el["q-meta-diff"].className = `meta-tag difficulty-tag diff-${q.difficulty}`;
    
    // Set question text
    this.el["q-text"].textContent = q.question;

    // Answers options buttons populate
    const container = this.el["answers-container"];
    container.innerHTML = "";
    
    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "answer-option-btn glass-card";
      btn.setAttribute("data-index", idx);
      
      const optPrefixes = ["A", "B", "C", "D"];
      btn.innerHTML = `
        <span class="opt-prefix">${optPrefixes[idx]}</span>
        <span class="opt-text">${this.escapeHtml(opt)}</span>
      `;
      container.appendChild(btn);
    });

    // Reset game controls
    this.el["game-feedback-text"].classList.add("hidden");
    this.el["game-feedback-text"].className = "feedback-bubble hidden";
    this.el["game-next-btn"].classList.add("hidden");
    
    // Save state timestamp
    game.questionStartTime = Date.now();
    window.QuizStorage.saveActiveSession(game);
  },

  /**
   * Escape HTML to avoid security vectors
   */
  escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  },

  /**
   * Handles Timer Loops
   */
  startTimerForQuestion() {
    const game = this.state.currentGame;
    
    // Stop any current intervals
    this.stopTimers();

    const maxTime = game.mode === "time-attack" ? 60 : 15;
    
    // Check if resuming and timer is set
    if (!game.timeLeft) {
      game.timeLeft = maxTime;
    }

    this.updateTimerDisplay(game.timeLeft, maxTime);

    game.timerInterval = setInterval(() => {
      game.timeLeft -= 1;
      
      // Warn sounds on last 5 seconds
      if (game.timeLeft <= 5 && game.timeLeft > 0) {
        window.QuizAudio.playTick();
      }

      this.updateTimerDisplay(game.timeLeft, maxTime);

      if (game.timeLeft <= 0) {
        this.stopTimers();
        if (game.mode === "time-attack") {
          // Time attack is over when global timer hits 0
          this.endQuizSession();
        } else {
          // Classic / Sudden Death: mark question as timeout (incorrect)
          this.handleAnswerSelection(-1); // -1 = Timeout
        }
      }

      // Save state to keep countdown recovered
      window.QuizStorage.saveActiveSession(game);
    }, 1000);
  },

  stopTimers() {
    if (this.state.currentGame.timerInterval) {
      clearInterval(this.state.currentGame.timerInterval);
      this.state.currentGame.timerInterval = null;
    }
  },

  updateTimerDisplay(secondsLeft, maxTime) {
    this.el["timer-time-left"].textContent = secondsLeft;
    
    // SVG circular progress calculation
    // Radius is 45, circumference is 2 * PI * r = 282.74
    const ring = this.el["timer-progress-ring"];
    const circumference = 282.74;
    const progress = secondsLeft / maxTime;
    const offset = circumference * (1 - progress);
    
    ring.style.strokeDashoffset = offset;

    // Apply color class triggers based on critical status
    const timerBox = this.el["timer-box"];
    timerBox.className = "timer-container";
    
    if (secondsLeft <= 4) {
      timerBox.classList.add("timer-critical");
    } else if (secondsLeft <= 8) {
      timerBox.classList.add("timer-warning");
    }
  },

  /**
   * Handle Answer click selection
   */
  handleAnswerSelection(selectedIndex) {
    const game = this.state.currentGame;
    const q = game.questions[game.currentIndex];
    
    // Stop timers for validation (except for time-attack which ticks globally, but here we still stop it temporarily for reading)
    this.stopTimers();
    
    // Disable all options buttons to prevent double clicks
    const optionBtns = document.querySelectorAll(".answer-option-btn");
    optionBtns.forEach(btn => btn.setAttribute("disabled", "true"));

    const elapsedSeconds = Math.round((Date.now() - game.questionStartTime) / 1000);
    game.totalTimeSpent += elapsedSeconds;

    const isCorrect = selectedIndex === q.answer;

    // Highlight choices
    if (selectedIndex !== -1) {
      const selectedBtn = document.querySelector(`.answer-option-btn[data-index="${selectedIndex}"]`);
      if (isCorrect) {
        selectedBtn.classList.add("correct-choice");
      } else {
        selectedBtn.classList.add("incorrect-choice");
      }
    }

    // Always show correct answer
    const correctBtn = document.querySelector(`.answer-option-btn[data-index="${q.answer}"]`);
    correctBtn.classList.add("correct-choice");

    // Feedback bubble updates
    const fb = this.el["game-feedback-text"];
    fb.classList.remove("hidden");

    if (isCorrect) {
      window.QuizAudio.playCorrect();
      
      // Score calculation
      game.streak += 1;
      game.totalCorrect += 1;
      if (game.streak > game.maxStreak) {
        game.maxStreak = game.streak;
      }

      // Base score calculation
      let scoreEarned = 100;
      
      // Streak addition
      if (game.streak > 1) {
        scoreEarned += (game.streak * 15);
      }

      // Time bonus (only if not timeout)
      if (game.mode !== "time-attack") {
        const timeBonus = Math.max(0, game.timeLeft) * 5;
        scoreEarned += timeBonus;
      }

      // Difficulty Multiplier
      if (q.difficulty === "medium") {
        scoreEarned = Math.round(scoreEarned * 1.25);
      } else if (q.difficulty === "hard") {
        scoreEarned = Math.round(scoreEarned * 1.5);
      }

      game.score += scoreEarned;
      this.el["game-status-score"].textContent = game.score;

      // Update feedback UI
      fb.textContent = `Correct! +${scoreEarned} pts`;
      fb.classList.add("correct-feedback");

      // Time Attack bonus time
      if (game.mode === "time-attack") {
        game.timeLeft += 3; // Add bonus 3 seconds
        fb.textContent = `Correct! +${scoreEarned} pts (+3s Bonus)`;
      }

    } else {
      window.QuizAudio.playIncorrect();
      
      // Reset streak
      game.streak = 0;

      // Update feedback UI
      fb.classList.add("incorrect-feedback");
      if (selectedIndex === -1) {
        fb.textContent = "Time Out!";
      } else {
        fb.textContent = "Incorrect!";
      }

      // Screen shake animation trigger on container card
      const card = this.el["question-card-box"];
      card.style.animation = "none";
      // Force reflow
      card.offsetHeight;
      card.style.animation = "shake 0.4s ease-in-out";

      // If Sudden Death mode, wrong answer ends game immediately!
      if (game.mode === "sudden-death") {
        setTimeout(() => {
          this.endQuizSession();
        }, 1200);
        return;
      }
    }

    // Save answer details for review
    game.answersHistory.push({
      questionText: q.question,
      options: q.options,
      selectedIndex: selectedIndex,
      correctIndex: q.answer,
      isCorrect: isCorrect,
      explanation: q.explanation || "No explanation available."
    });

    // Save state recovery
    window.QuizStorage.saveActiveSession(game);

    // Dynamic UI transitions
    // Display explanation context inside feedback text
    const explanationDiv = document.createElement("div");
    explanationDiv.className = "explanation-context-text";
    explanationDiv.style.cssText = `
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--text-secondary);
      margin-top: 10px;
      line-height: 1.4;
      max-width: 480px;
      margin-left: auto;
      margin-right: auto;
    `;
    explanationDiv.textContent = q.explanation || "";
    fb.appendChild(explanationDiv);

    // Enable next button
    this.el["game-next-btn"].classList.remove("hidden");
  },

  /**
   * Action of "Next Question"
   */
  goToNextQuestion() {
    const game = this.state.currentGame;
    game.currentIndex += 1;

    // Check if quiz has reached the end of pool
    if (game.currentIndex >= game.questions.length) {
      this.endQuizSession();
    } else {
      // Prepare and render next question
      this.renderCurrentQuestion();
      
      // Reset timer
      game.timeLeft = game.mode === "time-attack" ? game.timeLeft : 15;
      this.startTimerForQuestion();
    }
  },

  /**
   * End Quiz Quest Session
   */
  endQuizSession() {
    this.stopTimers();
    const game = this.state.currentGame;
    
    // Clear active saved state so they don't resume completed game
    window.QuizStorage.clearActiveSession();

    // 1. Save score to stats
    window.QuizStorage.updateUserStats(game.score, game.maxStreak);

    // 2. Submit to Leaderboard
    const entry = {
      username: this.state.user.username,
      avatar: this.state.user.avatar,
      score: game.score,
      category: game.category,
      categoryTitle: game.categoryTitle,
      mode: game.mode
    };
    window.QuizStorage.addLeaderboardEntry(entry);

    // 3. Render Results UI Screen
    this.renderQuizResults();
  },

  /**
   * Compile and display performance charts
   */
  renderQuizResults() {
    const game = this.state.currentGame;
    
    this.navigateTo("screen-results");
    
    // Set score counter increment animations
    this.animateValue("res-score", 0, game.score, 1000);
    
    // Calculations
    const accuracy = game.questions.length > 0 
      ? Math.round((game.totalCorrect / game.answersHistory.length) * 100) 
      : 0;
    this.el["res-accuracy"].textContent = `${accuracy}%`;
    
    const avgTime = game.answersHistory.length > 0
      ? Math.round(game.totalTimeSpent / game.answersHistory.length)
      : 0;
    this.el["res-time"].textContent = `${avgTime}s`;
    
    this.el["res-streak"].textContent = game.maxStreak;

    // Display review lists
    const reviewList = this.el["review-questions-list"];
    reviewList.innerHTML = "";

    game.answersHistory.forEach((item, idx) => {
      const reviewItem = document.createElement("div");
      reviewItem.className = `review-item glass-card ${item.isCorrect ? 'correct' : 'incorrect'}`;
      
      const optPrefixes = ["A", "B", "C", "D"];
      
      let optionsHtml = "";
      item.options.forEach((opt, optIdx) => {
        let optClass = "";
        if (optIdx === item.correctIndex) optClass = "correct";
        else if (optIdx === item.selectedIndex && !item.isCorrect) optClass = "user-incorrect";
        
        optionsHtml += `
          <div class="review-ans-item ${optClass}">
            <strong>${optPrefixes[optIdx]}:</strong> ${this.escapeHtml(opt)}
          </div>
        `;
      });

      reviewItem.innerHTML = `
        <div class="review-status-indicator">${item.isCorrect ? '✅' : '❌'}</div>
        <div class="review-details">
          <h4 class="review-q-title">Q${idx + 1}. ${item.questionText}</h4>
          <div class="review-ans-grid">
            ${optionsHtml}
          </div>
          <p class="description-text" style="margin-bottom:0; margin-top:8px;">
            <strong>Explanation:</strong> ${this.escapeHtml(item.explanation)}
          </p>
        </div>
      `;
      reviewList.appendChild(reviewItem);
    });

    // Custom titles based on results
    const title = this.el["result-title"];
    const greeting = this.el["result-greeting-badge"];
    
    if (accuracy === 100) {
      greeting.textContent = "🏆 Flawless Victory!";
      title.textContent = "Legendary!";
      window.QuizAudio.playVictory();
      this.triggerConfettiEffect();
    } else if (accuracy >= 80) {
      greeting.textContent = "🎖️ Outstanding Quest";
      title.textContent = "Superb Performance";
      window.QuizAudio.playVictory();
      this.triggerConfettiEffect();
    } else if (accuracy >= 50) {
      greeting.textContent = "👍 Quiz Passed";
      title.textContent = "Great Effort!";
      window.QuizAudio.playClick();
    } else {
      greeting.textContent = "📚 Keep Learning";
      title.textContent = "Practice Makes Perfect";
      window.QuizAudio.playClick();
    }

    this.el["result-subtitle"].innerHTML = `You completed the <strong>${game.categoryTitle}</strong> category in <strong>${game.mode}</strong> mode.`;
  },

  /**
   * Value counter increase animation
   */
  animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    if (!obj) return;
    
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      obj.innerHTML = Math.floor(progress * (end - start) + start).toLocaleString();
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  },

  /**
   * Confetti effect using HTML5 canvas
   */
  triggerConfettiEffect() {
    const canvas = this.el["confetti-canvas"];
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    
    // Set sizing
    let width = canvas.width = canvas.parentElement.offsetWidth;
    let height = canvas.height = canvas.parentElement.offsetHeight;
    
    // Handle screen resize
    window.addEventListener("resize", () => {
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    });

    const particles = [];
    const colors = ["#6366f1", "#ec4899", "#10b981", "#f59e0b", "#a855f7"];

    // Initialize 100 particles
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        r: Math.random() * 6 + 4,
        d: Math.random() * height,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.random() * 10 - 5,
        tiltAngleIncremental: Math.random() * 0.07 + 0.02,
        tiltAngle: 0
      });
    }

    let animationFrameId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      let active = false;
      
      particles.forEach((p, idx) => {
        p.tiltAngle += p.tiltAngleIncremental;
        p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
        p.x += Math.sin(p.tiltAngle);
        p.tilt = Math.sin(p.tiltAngle - idx/3) * 15;
        
        if (p.y < height) {
          active = true;
        }

        ctx.beginPath();
        ctx.lineWidth = p.r;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
        ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
        ctx.stroke();
      });

      if (active) {
        animationFrameId = window.requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    draw();

    // Stop animation after 6 seconds
    setTimeout(() => {
      window.cancelAnimationFrame(animationFrameId);
      ctx.clearRect(0, 0, width, height);
    }, 6000);
  },

  /**
   * Restart current category quiz
   */
  restartQuiz() {
    this.startSelectedQuiz();
  },

  /**
   * Load Leaderboard screen rows
   */
  loadLeaderboardTable() {
    const tbody = this.el["leaderboard-table-rows"];
    tbody.innerHTML = "";

    const filterCat = this.el["filter-category"].value;
    const filterMode = this.el["filter-mode"].value;

    let board = window.QuizStorage.getLeaderboard();

    // Apply filtering options
    if (filterCat !== "all") {
      // For custom category filtering
      if (filterCat === "custom") {
        board = board.filter(entry => entry.category.startsWith("custom-"));
      } else {
        board = board.filter(entry => entry.category === filterCat);
      }
    }

    if (filterMode !== "all") {
      board = board.filter(entry => entry.mode === filterMode);
    }

    if (board.length === 0) {
      this.el["leaderboard-empty-state"].classList.remove("hidden");
      return;
    }
    this.el["leaderboard-empty-state"].classList.add("hidden");

    board.forEach((entry, idx) => {
      const tr = document.createElement("tr");
      
      const dateFormatted = new Date(entry.date).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });

      let categoryBadge = entry.categoryTitle || entry.category;
      let modeBadge = entry.mode.toUpperCase();

      tr.innerHTML = `
        <td class="rank-column-val">#${idx + 1}</td>
        <td>
          <div class="user-cell-content">
            <span class="user-cell-avatar">${this.getAvatarEmoji(entry.avatar)}</span>
            <span>${this.escapeHtml(entry.username)}</span>
          </div>
        </td>
        <td><span class="meta-tag category-tag" style="padding:2px 8px; font-size:0.75rem;">${categoryBadge}</span></td>
        <td><span class="meta-tag difficulty-tag" style="padding:2px 8px; font-size:0.75rem;">${modeBadge}</span></td>
        <td class="score-column-val">${entry.score.toLocaleString()}</td>
        <td style="color:var(--text-muted); font-size:0.85rem;">${dateFormatted}</td>
      `;
      tbody.appendChild(tr);
    });
  },

  /**
   * Open Custom Quiz creator form
   */
  openQuizCreator() {
    this.navigateTo("screen-creator");
    
    // Reset form parameters
    this.el["quiz-builder-form"].reset();
    const container = this.el["creator-questions-container"];
    container.innerHTML = "";

    // Add first 5 questions by default
    for (let i = 0; i < 5; i++) {
      this.addQuestionFormRow();
    }
  },

  /**
   * Add a single question row inside builder form
   */
  addQuestionFormRow() {
    const container = this.el["creator-questions-container"];
    const qCount = container.children.length;
    
    const div = document.createElement("div");
    div.className = "creator-question-item glass-card";
    
    div.innerHTML = `
      <div class="question-item-header">
        <h4>Question #${qCount + 1}</h4>
        ${qCount >= 5 ? `<button type="button" class="creator-remove-q-btn">🗑️ Remove</button>` : ''}
      </div>
      
      <div class="input-group" style="margin-bottom:12px;">
        <label>Question Text</label>
        <input type="text" class="q-builder-text" placeholder="e.g., What is the atomic number of Hydrogen?" required>
      </div>

      <div class="options-builder-grid">
        <!-- Option 1 -->
        <div class="option-input-row">
          <input type="radio" name="correct-radio-${qCount}" class="option-correct-radio" checked value="0" title="Mark Option A Correct">
          <input type="text" class="q-builder-opt" data-idx="0" placeholder="Option A" required>
        </div>
        <!-- Option 2 -->
        <div class="option-input-row">
          <input type="radio" name="correct-radio-${qCount}" class="option-correct-radio" value="1" title="Mark Option B Correct">
          <input type="text" class="q-builder-opt" data-idx="1" placeholder="Option B" required>
        </div>
        <!-- Option 3 -->
        <div class="option-input-row">
          <input type="radio" name="correct-radio-${qCount}" class="option-correct-radio" value="2" title="Mark Option C Correct">
          <input type="text" class="q-builder-opt" data-idx="2" placeholder="Option C" required>
        </div>
        <!-- Option 4 -->
        <div class="option-input-row">
          <input type="radio" name="correct-radio-${qCount}" class="option-correct-radio" value="3" title="Mark Option D Correct">
          <input type="text" class="q-builder-opt" data-idx="3" placeholder="Option D" required>
        </div>
      </div>

      <div class="input-group" style="margin-bottom:0;">
        <label style="font-size:0.75rem;">Educational Explanation (Optional)</label>
        <input type="text" class="q-builder-exp" placeholder="e.g., Hydrogen has 1 proton, so its atomic number is 1.">
      </div>
    `;

    // Bind remove button handler if any
    const removeBtn = div.querySelector(".creator-remove-q-btn");
    if (removeBtn) {
      removeBtn.addEventListener("click", () => {
        window.QuizAudio.playClick();
        div.remove();
        this.reindexBuilderQuestions();
      });
    }

    container.appendChild(div);
  },

  /**
   * Re-numbers questions in builder list after deleting a row
   */
  reindexBuilderQuestions() {
    const container = this.el["creator-questions-container"];
    const rows = container.querySelectorAll(".creator-question-item");
    
    rows.forEach((row, idx) => {
      row.querySelector("h4").textContent = `Question #${idx + 1}`;
      
      // Update correct radio button names so they group correctly
      const radios = row.querySelectorAll(".option-correct-radio");
      radios.forEach(radio => {
        radio.setAttribute("name", `correct-radio-${idx}`);
      });
    });
  },

  /**
   * Save Custom Quiz
   */
  saveCustomQuizFromForm() {
    const title = this.el["creator-quiz-title"].value.trim();
    const desc = this.el["creator-quiz-desc"].value.trim();
    
    const container = this.el["creator-questions-container"];
    const questionItems = container.querySelectorAll(".creator-question-item");
    
    const questionsList = [];

    // Parse options and details
    questionItems.forEach((item, idx) => {
      const qText = item.querySelector(".q-builder-text").value.trim();
      const qExp = item.querySelector(".q-builder-exp").value.trim();
      
      const optionInputs = item.querySelectorAll(".q-builder-opt");
      const options = [];
      optionInputs.forEach(input => {
        options.push(input.value.trim());
      });

      const correctRadio = item.querySelector(`input[name="correct-radio-${idx}"]:checked`);
      const correctIndex = correctRadio ? parseInt(correctRadio.value) : 0;

      questionsList.push({
        id: `cq-${Date.now()}-${idx}`,
        difficulty: "medium", // Custom is set to medium by default
        question: qText,
        options: options,
        answer: correctIndex,
        explanation: qExp || "Correct answer validated."
      });
    });

    if (questionsList.length < 5) {
      alert("Please create at least 5 questions for your quiz challenge!");
      return;
    }

    const quizObject = {
      id: `custom-${Date.now()}`,
      title: title,
      description: desc,
      category: "custom",
      questions: questionsList
    };

    window.QuizStorage.saveCustomQuiz(quizObject);
    window.QuizAudio.playVictory();
    
    alert(`🎉 Quiz "${title}" created successfully!`);
    
    // Return to Custom Lobby list
    this.navigateTo("screen-custom-quizzes");
    this.loadCustomQuizzesLobby();
  },

  /**
   * Populates Custom Quizzes screen list
   */
  loadCustomQuizzesLobby() {
    const container = this.el["custom-quizzes-grid-list"];
    container.innerHTML = "";

    const list = window.QuizStorage.getCustomQuizzes();
    if (list.length === 0) {
      this.el["custom-quizzes-empty-state"].classList.remove("hidden");
      return;
    }
    this.el["custom-quizzes-empty-state"].classList.add("hidden");

    list.forEach(quiz => {
      const card = document.createElement("div");
      card.className = "custom-quiz-item-card glass-card";
      
      card.innerHTML = `
        <div class="custom-quiz-details">
          <h3>${this.escapeHtml(quiz.title)}</h3>
          <p>${this.escapeHtml(quiz.description)}</p>
          <span class="custom-quiz-qcount">${quiz.questions.length} Questions</span>
        </div>
        
        <div class="custom-quiz-actions">
          <button class="btn btn-primary btn-sm play-custom-btn" data-id="${quiz.id}">Play</button>
          <button class="btn btn-danger btn-sm delete-custom-btn" data-id="${quiz.id}">Delete</button>
        </div>
      `;

      // Play click trigger
      card.querySelector(".play-custom-btn").addEventListener("click", () => {
        window.QuizAudio.playClick();
        
        // Select this category in the radio box
        this.renderCategorySelectionCards(); // refresh just in case
        const radio = document.querySelector(`input[name="quiz-category"][value="${quiz.id}"]`);
        if (radio) radio.checked = true;
        
        // Back to lobby and start
        this.navigateTo("screen-lobby");
        this.startSelectedQuiz();
      });

      // Delete trigger
      card.querySelector(".delete-custom-btn").addEventListener("click", () => {
        window.QuizAudio.playClick();
        if (confirm(`Are you sure you want to delete the quiz "${quiz.title}"?`)) {
          window.QuizStorage.deleteCustomQuiz(quiz.id);
          this.loadCustomQuizzesLobby();
        }
      });

      container.appendChild(card);
    });
  }
};

// Start application on page load
window.addEventListener("DOMContentLoaded", () => {
  QuizApp.init();
});
