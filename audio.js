/**
 * Programmatic Web Audio API Synthesizer for QuizQuest
 * Generates high-fidelity sound effects without loading external files.
 */

const QuizAudio = {
  ctx: null,
  enabled: true,

  /**
   * Initialize AudioContext (must be triggered by user interaction)
   */
  init() {
    if (this.ctx) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContextClass();
    } catch (e) {
      console.warn("Web Audio API is not supported in this browser:", e);
    }
  },

  /**
   * Resumes the audio context if it was suspended
   */
  async resumeContext() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  },

  /**
   * Toggle mute state
   */
  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem("quiz_audio_enabled", this.enabled);
    return this.enabled;
  },

  /**
   * Load setting from storage
   */
  loadSetting() {
    const saved = localStorage.getItem("quiz_audio_enabled");
    if (saved !== null) {
      this.enabled = saved === "true";
    }
  },

  /**
   * Helper to create a master gain and connection flow
   */
  createSound(duration) {
    if (!this.enabled || !this.ctx) return null;
    
    // Resume context if needed
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    return { osc, gainNode };
  },

  /**
   * playClick: Short subtle interface click sound
   */
  playClick() {
    this.init();
    const sound = this.createSound(0.05);
    if (!sound) return;

    const { osc, gainNode } = sound;
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.05);

    gainNode.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  },

  /**
   * playTick: Quick alert beep when the timer is low (last 5 seconds)
   */
  playTick() {
    this.init();
    const sound = this.createSound(0.08);
    if (!sound) return;

    const { osc, gainNode } = sound;
    osc.type = "sine";
    osc.frequency.setValueAtTime(1000, this.ctx.currentTime);

    gainNode.gain.setValueAtTime(0.05, this.ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  },

  /**
   * playCorrect: Ascending musical major-third chord
   */
  playCorrect() {
    this.init();
    if (!this.enabled || !this.ctx) return;
    
    this.resumeContext();
    
    const now = this.ctx.currentTime;
    
    // Play two notes for a rich harmonic chord (C5 + E5 -> G5)
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
    
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.06, now + idx * 0.06 + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      
      osc.start(now + idx * 0.06);
      osc.stop(now + 0.5);
    });
  },

  /**
   * playIncorrect: Deselecting low buzzer sound that slides down
   */
  playIncorrect() {
    this.init();
    const sound = this.createSound(0.4);
    if (!sound) return;

    const { osc, gainNode } = sound;
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(70, this.ctx.currentTime + 0.35);

    gainNode.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.38);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.4);
  },

  /**
   * playVictory: Celebratory arpeggio in C Major
   */
  playVictory() {
    this.init();
    if (!this.enabled || !this.ctx) return;
    
    this.resumeContext();
    
    const now = this.ctx.currentTime;
    // Arpeggio: C4, E4, G4, C5, E5, G5, C6
    const arpeggio = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
    
    arpeggio.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);
      
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.08, now + idx * 0.08 + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.4);
      
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.45);
    });
  }
};

// Initialize settings
QuizAudio.loadSetting();
window.QuizAudio = QuizAudio;
