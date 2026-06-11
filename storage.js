/**
 * LocalStorage State Persistence for QuizQuest
 * Safely manages profiles, statistics, leaderboards, custom quizzes, and session recovery.
 */

const QuizStorage = {
  // LocalStorage Keys
  KEYS: {
    PROFILE: "quiz_quest_profile",
    STATS: "quiz_quest_stats",
    LEADERBOARD: "quiz_quest_leaderboard",
    CUSTOM_QUIZZES: "quiz_quest_custom_quizzes",
    ACTIVE_SESSION: "quiz_quest_active_session"
  },

  /**
   * Safe localStorage wrapper
   */
  _get(key, defaultValue) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch (e) {
      console.error(`Error reading key "${key}" from localStorage:`, e);
      return defaultValue;
    }
  },

  _set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error(`Error writing key "${key}" to localStorage:`, e);
      return false;
    }
  },

  /**
   * PROFILE OPERATIONS
   */
  saveProfile(username, avatar) {
    return this._set(this.KEYS.PROFILE, { username, avatar });
  },

  getProfile() {
    return this._get(this.KEYS.PROFILE, null);
  },

  /**
   * USER STATISTICS
   */
  getUserStats() {
    return this._get(this.KEYS.STATS, {
      totalScore: 0,
      quizzesPlayed: 0,
      highestStreak: 0
    });
  },

  updateUserStats(score, streak) {
    const current = this.getUserStats();
    current.totalScore += score;
    current.quizzesPlayed += 1;
    if (streak > current.highestStreak) {
      current.highestStreak = streak;
    }
    this._set(this.KEYS.STATS, current);
    return current;
  },

  /**
   * LEADERBOARD OPERATIONS
   */
  getLeaderboard() {
    return this._get(this.KEYS.LEADERBOARD, []);
  },

  addLeaderboardEntry(entry) {
    // entry: { username, avatar, score, category, categoryTitle, mode, date }
    const board = this.getLeaderboard();
    board.push({
      ...entry,
      date: entry.date || new Date().toISOString()
    });
    
    // Sort descending by score, then limit to top 100 entries
    board.sort((a, b) => b.score - a.score);
    const trimmed = board.slice(0, 100);
    
    this._set(this.KEYS.LEADERBOARD, trimmed);
    return trimmed;
  },

  clearLeaderboard() {
    this._set(this.KEYS.LEADERBOARD, []);
  },

  /**
   * CUSTOM QUIZZES OPERATIONS
   */
  getCustomQuizzes() {
    return this._get(this.KEYS.CUSTOM_QUIZZES, []);
  },

  saveCustomQuiz(quiz) {
    // quiz: { id, title, description, category: "custom", questions: [...] }
    const list = this.getCustomQuizzes();
    
    // Check if it already exists to overwrite, or append
    const existingIndex = list.findIndex(q => q.id === quiz.id);
    if (existingIndex !== -1) {
      list[existingIndex] = quiz;
    } else {
      list.push(quiz);
    }
    
    return this._set(this.KEYS.CUSTOM_QUIZZES, list);
  },

  deleteCustomQuiz(quizId) {
    const list = this.getCustomQuizzes();
    const filtered = list.filter(q => q.id !== quizId);
    return this._set(this.KEYS.CUSTOM_QUIZZES, filtered);
  },

  getCustomQuizById(quizId) {
    const list = this.getCustomQuizzes();
    return list.find(q => q.id === quizId) || null;
  },

  /**
   * ACTIVE SESSION RECOVERY
   */
  saveActiveSession(sessionState) {
    return this._set(this.KEYS.ACTIVE_SESSION, sessionState);
  },

  getActiveSession() {
    return this._get(this.KEYS.ACTIVE_SESSION, null);
  },

  clearActiveSession() {
    try {
      localStorage.removeItem(this.KEYS.ACTIVE_SESSION);
    } catch (e) {
      console.error("Error clearing active session:", e);
    }
  }
};

window.QuizStorage = QuizStorage;
