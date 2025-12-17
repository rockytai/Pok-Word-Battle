
export const AudioEngine = {
  ctx: null as AudioContext | null,
  
  init: function() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
          this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },

  playTone: function(freq: number, type: OscillatorType, duration: number, vol = 0.1) {
    if (!this.ctx) return;
    try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(vol, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
        console.error("Audio error:", e);
    }
  },

  playSelect: function() {
    this.init();
    // High pitch blip
    this.playTone(1200, 'square', 0.1, 0.05);
  },

  playAttack: function() {
    this.init();
    // Tackle sound: swift noise
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = 'sawtooth'; // Rougher sound for physical hit
    osc.frequency.setValueAtTime(150, this.ctx!.currentTime);
    osc.frequency.linearRampToValueAtTime(50, this.ctx!.currentTime + 0.1);
    gain.gain.setValueAtTime(0.2, this.ctx!.currentTime);
    gain.gain.linearRampToValueAtTime(0, this.ctx!.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(this.ctx!.destination);
    osc.start();
    osc.stop(this.ctx!.currentTime + 0.1);
  },

  playDamage: function() {
    this.init();
    // Crunch sound
    this.playTone(100, 'square', 0.1, 0.2); 
    setTimeout(() => this.playTone(80, 'square', 0.15, 0.2), 50);
  },

  playWin: function() {
    this.init();
    // Classic victory arpeggio
    const notes = [523.25, 659.25, 783.99, 1046.50, 783.99, 1046.50];
    const timing = [0, 0.15, 0.3, 0.45, 0.6, 0.75];
    
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 'square', 0.15, 0.1), timing[i] * 1000);
    });
  },

  playFail: function() {
    this.init();
    // Descending slide
    this.playTone(300, 'sawtooth', 0.4, 0.2);
    setTimeout(() => this.playTone(250, 'sawtooth', 0.4, 0.2), 200);
  },

  speak: function(text: string) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const msVoice = voices.find(v => v.lang === 'ms-MY') || voices.find(v => v.lang === 'id-ID');
    if (msVoice) utterance.voice = msVoice;
    utterance.lang = 'ms-MY';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
};