/**
 * Web Audio API 音響エフェクト合成器 ＆ Web Speech API 音声合成・認識
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.hasInit = false;
  }

  // ユーザーの初回クリックでAudioContextを初期化（ブラウザ制限の解除）
  init() {
    if (!this.hasInit) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.hasInit = true;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // 1. 星獲得のキラキラチャイム音
  playStarSound() {
    this.init();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.08);

      gain.gain.setValueAtTime(0.01, this.ctx.currentTime + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.3, this.ctx.currentTime + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + idx * 0.08 + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + idx * 0.08);
      osc.stop(this.ctx.currentTime + idx * 0.08 + 0.36);
    });
  }

  // 2. 正解・大成功ファンファーレ
  playFanfare() {
    this.init();
    if (!this.ctx) return;

    // ド・ミ・ソ・ド・ソ・ド (ファンファーレ)
    const melody = [
      { f: 523.25, t: 0.0, d: 0.12 },
      { f: 659.25, t: 0.12, d: 0.12 },
      { f: 783.99, t: 0.24, d: 0.12 },
      { f: 1046.5, t: 0.38, d: 0.35 }
    ];

    melody.forEach(note => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.f, this.ctx.currentTime + note.t);

      gain.gain.setValueAtTime(0.01, this.ctx.currentTime + note.t);
      gain.gain.linearRampToValueAtTime(0.3, this.ctx.currentTime + note.t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + note.t + note.d);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + note.t);
      osc.stop(this.ctx.currentTime + note.t + note.d + 0.05);
    });
  }

  // 3. ガチャのハンドルを回す「ガチッ」音
  playCrankSound() {
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(60, this.ctx.currentTime + 0.09);

    gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.09);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.1);
  }

  // 4. ガチャカプセルが転がり落ちる「コロン」音
  playDropSound() {
    this.init();
    if (!this.ctx) return;

    [260, 220].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.12);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.8, this.ctx.currentTime + idx * 0.12 + 0.1);

      gain.gain.setValueAtTime(0.3, this.ctx.currentTime + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + idx * 0.12 + 0.1);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + idx * 0.12);
      osc.stop(this.ctx.currentTime + idx * 0.12 + 0.12);
    });
  }

  // 5. カプセルが開く「ポンッ！」音
  playPopSound() {
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(350, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.13);
  }

  // 6. かわいいUIクリック・ピコッ音
  playClickSound() {
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1320, this.ctx.currentTime + 0.06);

    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.07);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.08);
  }
}

/**
 * 音声合成（TTS）＆ 音声認識管理クラス
 */
class SpeechController {
  constructor() {
    this.synth = window.speechSynthesis || null;
    this.chineseVoice = null;
    this.japaneseVoice = null;
    this.recognition = null;
    this.isListening = false;
    this.currentAudio = null;
    this.audioCache = new Map();
    this.initVoices();
    this.initRecognition();
  }

  initVoices() {
    if (!this.synth) return;

    const loadVoices = () => {
      const voices = this.synth.getVoices();
      // 中国語の声を探す (普通話 zh-CN を優先)
      this.chineseVoice = voices.find(v => v.lang.replace('_', '-').startsWith('zh-CN')) ||
                          voices.find(v => v.lang.startsWith('zh')) || null;
      // 日本語の解説用の声
      this.japaneseVoice = voices.find(v => v.lang.replace('_', '-').startsWith('ja')) || null;
    };

    loadVoices();
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = loadVoices;
    }
  }

  // 再生中の音声（MP3 / TTS）をすべて停止する
  stopAll() {
    if (this.currentAudio) {
      try {
        this.currentAudio.onended = null;
        this.currentAudio.onerror = null;
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch (e) {}
      this.currentAudio = null;
    }
    if (this.synth) {
      this.synth.cancel();
    }
  }

  // 中国語を発音する（事前生成の高音質ネイティブ普通話MP3を優先、失敗時のみTTSへフォールバック）
  speakChinese(text, slow = false, onEnd = null) {
    this.stopAll();

    const manifest = window.AUDIO_MANIFEST || {};
    const entry = manifest[text];
    const audioUrl = entry ? (slow ? entry.slow : entry.normal) : null;

    if (audioUrl) {
      let audio = this.audioCache.get(audioUrl);
      if (!audio) {
        audio = new Audio(audioUrl);
        audio.preload = 'auto';
        this.audioCache.set(audioUrl, audio);
      }

      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        if (this.currentAudio === audio) {
          this.currentAudio = null;
        }
        if (onEnd) onEnd();
      };

      const fallback = () => {
        if (finished) return;
        finished = true;
        if (this.currentAudio === audio) {
          this.currentAudio = null;
        }
        this._speakChineseFallback(text, slow, onEnd);
      };

      audio.currentTime = 0;
      audio.onended = done;
      audio.onerror = fallback;
      this.currentAudio = audio;

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          console.warn('MP3 playback failed, falling back to Web Speech API:', err);
          fallback();
        });
      }
      return;
    }

    this._speakChineseFallback(text, slow, onEnd);
  }

  // ブラウザ標準TTSへのフォールバック
  _speakChineseFallback(text, slow = false, onEnd = null) {
    if (!this.synth) {
      console.warn('SpeechSynthesis is not supported');
      if (onEnd) onEnd();
      return;
    }

    this.synth.cancel();

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'zh-CN';
    if (this.chineseVoice) {
      utter.voice = this.chineseVoice;
    }

    utter.rate = slow ? 0.6 : 0.88;
    utter.pitch = 1.0;

    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }

    this.synth.speak(utter);
  }

  // 日本語のヒントを読み上げる
  speakJapanese(text, onEnd = null) {
    this.stopAll();
    if (!this.synth) return;

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ja-JP';
    if (this.japaneseVoice) {
      utter.voice = this.japaneseVoice;
    }
    utter.rate = 1.0;
    utter.pitch = 1.1;

    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }

    this.synth.speak(utter);
  }

  // 音声認識（子供のマイク入力）の初期化
  initRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      this.recognition = null;
      return;
    }

    try {
      this.recognition = new SpeechRec();
      this.recognition.lang = 'zh-CN';
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.maxAlternatives = 3;
    } catch (e) {
      console.error('Speech recognition init error:', e);
      this.recognition = null;
    }
  }

  isSpeechRecognitionSupported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  // マイクで子供の発音を聞く
  listen(targetWord, onResult, onError, onStart, onEnd) {
    if (!this.recognition) {
      if (onError) onError('NOT_SUPPORTED');
      return;
    }

    if (this.isListening) {
      try { this.recognition.abort(); } catch (e) {}
    }

    this.recognition.onstart = () => {
      this.isListening = true;
      if (onStart) onStart();
    };

    this.recognition.onresult = (event) => {
      const results = event.results[0];
      const recognizedTexts = [];
      for (let i = 0; i < results.length; i++) {
        recognizedTexts.push(results[i].transcript.trim());
      }
      this.isListening = false;
      if (onResult) {
        onResult(recognizedTexts, targetWord);
      }
    };

    this.recognition.onerror = (event) => {
      this.isListening = false;
      if (onError) onError(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      if (onEnd) onEnd();
    };

    try {
      this.recognition.start();
    } catch (err) {
      this.isListening = false;
      if (onError) onError(err);
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {}
      this.isListening = false;
    }
  }
}

// グローバルインスタンス
window.soundEngine = new SoundEngine();
window.speechController = new SpeechController();
