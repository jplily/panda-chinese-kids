/**
 * 日本の子供向け中国語発音学習アプリ - メインアプリケーションロジック
 */

class ChineseLearningApp {
  constructor() {
    this.storageKey = 'panda_chinese_learning_data_v1';
    this.state = this.loadState();
    this.currentCategory = 'retroflex';
    this.activeWord = null;
    this.confettiCanvas = null;
    this.confettiParticles = [];
    this.isSpinningGashapon = false;

    this.init();
  }

  // データの永続化
  loadState() {
    const saved = localStorage.getItem(this.storageKey);
    const defaultState = {
      stars: 5, // 最初にお試しガチャができるように5個プレゼント！
      totalEarnedStars: 5,
      unlockedStickers: ['st_panda_kungfu'], // 初回プレゼントシール
      unlockedMedals: ['m_first_voice'],
      practicedWords: {},
      streak: 1,
      lastActiveDate: new Date().toDateString()
    };

    if (!saved) return defaultState;
    try {
      const parsed = JSON.parse(saved);
      return { ...defaultState, ...parsed };
    } catch (e) {
      return defaultState;
    }
  }

  saveState() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    this.updateHeaderStats();
  }

  init() {
    this.initConfetti();
    this.bindEvents();
    this.renderCategoryTabs();
    this.renderWordList();
    this.renderTongueStudio();
    this.renderStickerAlbum();
    this.renderMedals();
    this.updateHeaderStats();
    this.setRandomMascotMessage('welcome');
    this.checkGashaponButtonState();

    // URLパラメータによるダイレクトオープン（共有・テスト用）
    const urlParams = new URLSearchParams(window.location.search);
    const targetTab = urlParams.get('tab');
    if (targetTab) {
      const btn = document.querySelector(`.nav-tab-btn[data-target="${targetTab}"]`);
      if (btn) btn.click();
    }
    const openWordId = urlParams.get('openModal');
    if (openWordId) {
      const targetWord = APP_DATA.words.find(w => w.id === openWordId);
      if (targetWord) {
        this.openWordModal(targetWord);
      }
    }
  }

  // 紙吹雪（Confetti）エフェクトの初期化
  initConfetti() {
    this.confettiCanvas = document.getElementById('confettiCanvas');
    if (!this.confettiCanvas) return;
    this.confettiCtx = this.confettiCanvas.getContext('2d');

    const resize = () => {
      this.confettiCanvas.width = window.innerWidth;
      this.confettiCanvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();
  }

  triggerConfetti() {
    if (!this.confettiCtx) return;
    const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#FF8E72', '#A06CD5', '#6BCB77', '#4D96FF'];
    const count = 70;

    for (let i = 0; i < count; i++) {
      this.confettiParticles.push({
        x: window.innerWidth / 2 + (Math.random() * 200 - 100),
        y: window.innerHeight / 2 - 50,
        vx: (Math.random() - 0.5) * 16,
        vy: (Math.random() - 0.8) * 18,
        size: Math.random() * 9 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rSpeed: (Math.random() - 0.5) * 12,
        gravity: 0.35,
        opacity: 1
      });
    }

    if (!this.isConfettiRunning) {
      this.isConfettiRunning = true;
      this.animateConfetti();
    }
  }

  animateConfetti() {
    if (!this.isConfettiRunning) return;
    this.confettiCtx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);

    for (let i = this.confettiParticles.length - 1; i >= 0; i--) {
      const p = this.confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.rSpeed;
      p.opacity -= 0.012;

      this.confettiCtx.save();
      this.confettiCtx.translate(p.x, p.y);
      this.confettiCtx.rotate((p.rotation * Math.PI) / 180);
      this.confettiCtx.fillStyle = p.color;
      this.confettiCtx.globalAlpha = Math.max(0, p.opacity);
      this.confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
      this.confettiCtx.restore();

      if (p.opacity <= 0 || p.y > window.innerHeight) {
        this.confettiParticles.splice(i, 1);
      }
    }

    if (this.confettiParticles.length > 0) {
      requestAnimationFrame(() => this.animateConfetti());
    } else {
      this.isConfettiRunning = false;
      this.confettiCtx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);
    }
  }

  // ヘッダーの星・進行状況表示更新
  updateHeaderStats() {
    const starCountEl = document.getElementById('headerStarCount');
    const totalStarCountEl = document.getElementById('headerTotalStarCount');
    const gashaponStarCountEl = document.getElementById('gashaponStarsDisplay');
    const stickerCountBadge = document.getElementById('stickerCountBadge');

    if (starCountEl) starCountEl.textContent = this.state.stars;
    if (totalStarCountEl) totalStarCountEl.textContent = this.state.totalEarnedStars;
    if (gashaponStarCountEl) gashaponStarCountEl.textContent = this.state.stars;

    const totalStickers = APP_DATA.stickers.length;
    const collectedCount = this.state.unlockedStickers.length;
    if (stickerCountBadge) {
      stickerCountBadge.textContent = `${collectedCount}/${totalStickers}`;
    }

    this.checkGashaponButtonState();
  }

  // イベントリスナーの登録
  bindEvents() {
    // ナビゲーションタブ
    const navButtons = document.querySelectorAll('.nav-tab-btn');
    navButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        window.soundEngine.playClickSound();
        navButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const targetSection = btn.dataset.target;
        document.querySelectorAll('.app-section').forEach(sec => sec.classList.remove('active'));
        const activeSec = document.getElementById(targetSection);
        if (activeSec) activeSec.classList.add('active');

        if (targetSection === 'sectionGashapon') {
          this.checkGashaponButtonState();
          if (this.state.stars >= 5) {
            this.setRandomMascotMessage('gashaponReady');
          }
        }
      });
    });

    // マスコット（パンダ）のクリックアクション
    const mascotEl = document.getElementById('mascotCharacter');
    if (mascotEl) {
      mascotEl.addEventListener('click', () => {
        window.soundEngine.playClickSound();
        mascotEl.classList.add('bounce-anim');
        setTimeout(() => mascotEl.classList.remove('bounce-anim'), 600);
        window.speechController.speakChinese('你好！我叫圆圆！', false);
        this.setMascotText('ニーハオ！パンダの「ユエンユエン」だよ！いっしょに発音の冒険に出発しよう！🐼');
      });
    }

    // ガチャのレバー回転ボタン
    const crankBtn = document.getElementById('crankButton');
    if (crankBtn) {
      crankBtn.addEventListener('click', () => this.spinGashapon());
    }

    // モーダルを閉じるボタン
    const closeModalBtn = document.getElementById('closeModalBtn');
    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', () => this.closeWordModal());
    }

    const closeStickerDetailBtn = document.getElementById('closeStickerDetailBtn');
    if (closeStickerDetailBtn) {
      closeStickerDetailBtn.addEventListener('click', () => this.closeStickerDetailModal());
    }

    const closeGashaponResultBtn = document.getElementById('closeGashaponResultBtn');
    if (closeGashaponResultBtn) {
      closeGashaponResultBtn.addEventListener('click', () => this.closeGashaponResultModal());
    }

    // モーダル背景クリックで閉じる
    window.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-overlay')) {
        this.closeWordModal();
        this.closeStickerDetailModal();
        this.closeGashaponResultModal();
      }
    });
  }

  // カテゴリータブの描画
  renderCategoryTabs() {
    const container = document.getElementById('categoryTabsContainer');
    if (!container) return;

    container.innerHTML = '';
    APP_DATA.categories.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = `category-pill ${cat.id === this.currentCategory ? 'active' : ''}`;
      btn.innerHTML = `<span class="pill-icon">${cat.icon}</span><span class="pill-text">${cat.name}</span>`;
      btn.addEventListener('click', () => {
        window.soundEngine.playClickSound();
        this.currentCategory = cat.id;
        document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        this.renderWordList();
      });
      container.appendChild(btn);
    });
  }

  // 単語リストの描画
  renderWordList() {
    const listContainer = document.getElementById('wordListContainer');
    const catBanner = document.getElementById('categoryBanner');
    if (!listContainer) return;

    const currentCatObj = APP_DATA.categories.find(c => c.id === this.currentCategory);
    if (catBanner && currentCatObj) {
      catBanner.innerHTML = `
        <div class="cat-banner-content" style="border-left: 6px solid ${currentCatObj.color}">
          <div class="cat-banner-header">
            <span class="cat-banner-icon">${currentCatObj.icon}</span>
            <div>
              <h2 class="cat-banner-title">${currentCatObj.name}</h2>
              <div class="cat-banner-subtitle">${currentCatObj.subtitle}</div>
            </div>
          </div>
          <p class="cat-banner-desc">${currentCatObj.desc}</p>
        </div>
      `;
    }

    const filteredWords = APP_DATA.words.filter(w => w.categoryId === this.currentCategory);
    listContainer.innerHTML = '';

    filteredWords.forEach(word => {
      const practicedTimes = this.state.practicedWords[word.id] || 0;
      const card = document.createElement('div');
      card.className = 'word-card';

      // 声調の視覚化バッジ
      const toneBadge = word.tone > 0 
        ? `<span class="tone-tag tone-${word.tone}">第${word.tone}声</span>` 
        : `<span class="tone-tag tone-twister">早口ことば</span>`;

      card.innerHTML = `
        <div class="word-card-top">
          <div class="badge-group">
            <span class="word-card-emoji">${word.emoji}</span>
            ${toneBadge}
            <span class="tongue-pill-badge">👅 舌の図</span>
          </div>
          <div class="practice-count-badge">
            ⭐ <span>${practicedTimes}</span> 回
          </div>
        </div>

        <div class="word-card-center">
          <div class="character-display">${word.character}</div>
          <div class="pinyin-display">${word.pinyin}</div>
          <div class="kana-display">${word.kana}</div>
          <div class="meaning-display">${word.meaning}</div>
        </div>

        <div class="word-card-actions">
          <button class="card-btn btn-listen-fast" title="ふつうの速さで聞く">
            🔊 きく
          </button>
          <button class="card-btn btn-listen-slow" title="ゆっくり聞く">
            🐢 ゆっくり
          </button>
          <button class="card-btn btn-practice-modal" title="発音レッスンをひらく">
            🎤 練習する！
          </button>
        </div>
      `;

      // イベント
      const btnFast = card.querySelector('.btn-listen-fast');
      const btnSlow = card.querySelector('.btn-listen-slow');
      const btnPractice = card.querySelector('.btn-practice-modal');

      btnFast.addEventListener('click', (e) => {
        e.stopPropagation();
        window.soundEngine.playClickSound();
        card.classList.add('pulse-card');
        window.speechController.speakChinese(word.character, false, () => {
          card.classList.remove('pulse-card');
        });
      });

      btnSlow.addEventListener('click', (e) => {
        e.stopPropagation();
        window.soundEngine.playClickSound();
        card.classList.add('pulse-card');
        window.speechController.speakChinese(word.character, true, () => {
          card.classList.remove('pulse-card');
        });
      });

      btnPractice.addEventListener('click', () => {
        window.soundEngine.playClickSound();
        this.openWordModal(word);
      });

      card.addEventListener('click', () => {
        window.soundEngine.playClickSound();
        this.openWordModal(word);
      });

      listContainer.appendChild(card);
    });
  }

  // 舌の位置とお口の形スタジオ（Tongue Studio）の描画
  renderTongueStudio() {
    const tabsContainer = document.getElementById('tongueStudioTabs');
    const viewer = document.getElementById('tongueStudioViewer');
    if (!tabsContainer || !viewer || !window.TongueDiagrams) return;

    const diagramKeys = [
      { key: 'retroflex', label: 'そり舌音 (zh/ch/sh/r)', icon: '👅', sampleWord: '热', pinyin: 'rè' },
      { key: 'flat_s', label: '平舌音 (z/c/s)', icon: '😊', sampleWord: '四', pinyin: 'sì' },
      { key: 'umlaut_u', label: '魔法の「ü」', icon: '🐠', sampleWord: '鱼', pinyin: 'yú' },
      { key: 'f_sound', label: '唇歯音「f」', icon: '✈️', sampleWord: '飞机', pinyin: 'fēijī' },
      { key: 'nasal_n', label: '前鼻音「-n」', icon: '👃', sampleWord: '心', pinyin: 'xīn' },
      { key: 'nasal_ng', label: '後鼻音「-ng」', icon: '🔔', sampleWord: '星', pinyin: 'xīng' }
    ];

    tabsContainer.innerHTML = '';
    let currentKey = 'retroflex';

    const updateView = (key) => {
      const info = diagramKeys.find(d => d.key === key);
      const diag = window.TongueDiagrams[key];
      if (!diag) return;

      viewer.innerHTML = `
        <div class="studio-card-box">
          <div class="studio-header">
            <div class="studio-title-wrap">
              <span class="studio-icon">${info.icon}</span>
              <div>
                <h3 class="studio-title">${diag.title}</h3>
                <div class="studio-badge">${diag.badge}</div>
              </div>
            </div>
            <div class="studio-audio-ctrl">
              <button class="studio-sample-btn" id="studioPlaySample">
                <span>🔊</span> お手本の音をきく (${info.sampleWord} / ${info.pinyin})
              </button>
            </div>
          </div>
          <div class="studio-diagram-body">
            ${diag.render()}
          </div>
        </div>
      `;

      const playBtn = document.getElementById('studioPlaySample');
      if (playBtn) {
        playBtn.onclick = () => {
          window.soundEngine.playClickSound();
          window.speechController.speakChinese(info.sampleWord, false);
        };
      }
    };

    diagramKeys.forEach((item, index) => {
      const btn = document.createElement('button');
      btn.className = `studio-tab-btn ${index === 0 ? 'active' : ''}`;
      btn.innerHTML = `<span>${item.icon}</span> <span>${item.label}</span>`;
      btn.onclick = () => {
        window.soundEngine.playClickSound();
        tabsContainer.querySelectorAll('.studio-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentKey = item.key;
        updateView(currentKey);
      };
      tabsContainer.appendChild(btn);
    });

    updateView(currentKey);
  }

  // 声調のピッチ曲線SVG生成
  generateToneDiagram(tone) {
    if (tone === 1) {
      return `
        <div class="tone-curve-box">
          <div class="tone-pitch-label">高 5</div>
          <svg viewBox="0 0 100 40" class="tone-svg">
            <line x1="10" y1="12" x2="90" y2="12" stroke="#FF5722" stroke-width="5" stroke-linecap="round" />
            <circle cx="10" cy="12" r="4" fill="#FF5722" />
            <circle cx="90" cy="12" r="4" fill="#FF5722" />
          </svg>
          <div class="tone-desc-small">高く平らにキープ (55)</div>
        </div>
      `;
    } else if (tone === 2) {
      return `
        <div class="tone-curve-box">
          <div class="tone-pitch-label">上 3→5</div>
          <svg viewBox="0 0 100 40" class="tone-svg">
            <path d="M10,32 Q50,26 90,8" fill="none" stroke="#4CAF50" stroke-width="5" stroke-linecap="round" />
            <circle cx="10" cy="32" r="4" fill="#4CAF50" />
            <circle cx="90" cy="8" r="4" fill="#4CAF50" />
          </svg>
          <div class="tone-desc-small">えっ！？と急上昇 (35)</div>
        </div>
      `;
    } else if (tone === 3) {
      return `
        <div class="tone-curve-box">
          <div class="tone-pitch-label">下上 2→1→4</div>
          <svg viewBox="0 0 100 40" class="tone-svg">
            <path d="M10,24 Q45,40 60,36 T90,14" fill="none" stroke="#2196F3" stroke-width="5" stroke-linecap="round" />
            <circle cx="10" cy="24" r="4" fill="#2196F3" />
            <circle cx="50" cy="38" r="4" fill="#2196F3" />
            <circle cx="90" cy="14" r="4" fill="#2196F3" />
          </svg>
          <div class="tone-desc-small">深く沈んで少し上がる (214)</div>
        </div>
      `;
    } else if (tone === 4) {
      return `
        <div class="tone-curve-box">
          <div class="tone-pitch-label">落 5→1</div>
          <svg viewBox="0 0 100 40" class="tone-svg">
            <line x1="10" y1="8" x2="90" y2="34" stroke="#9C27B0" stroke-width="5" stroke-linecap="round" />
            <circle cx="10" cy="8" r="4" fill="#9C27B0" />
            <circle cx="90" cy="34" r="4" fill="#9C27B0" />
          </svg>
          <div class="tone-desc-small">上から一気に叩き落とす (51)</div>
        </div>
      `;
    }
    return '';
  }

  // 発音特訓モーダルを開く
  openWordModal(word) {
    this.activeWord = word;
    const modal = document.getElementById('wordDetailModal');
    if (!modal) return;

    document.getElementById('modalCharacter').textContent = word.character;
    document.getElementById('modalPinyin').textContent = word.pinyin;
    document.getElementById('modalKana').textContent = word.kana;
    document.getElementById('modalMeaning').textContent = word.meaning;
    document.getElementById('modalTipJa').textContent = word.tipJa;
    document.getElementById('modalExample').textContent = word.exampleSentence;
    document.getElementById('modalFunFact').textContent = word.funFact;

    // 声調図
    const toneBox = document.getElementById('modalToneDiagram');
    if (toneBox) {
      toneBox.innerHTML = this.generateToneDiagram(word.tone);
    }

    // 舌の位置とお口の形イラストの描画
    const tongueBox = document.getElementById('modalTongueDiagramContainer');
    if (tongueBox && window.TongueDiagrams && window.getDiagramTypeForWord) {
      const diagType = window.getDiagramTypeForWord(word);
      const diag = window.TongueDiagrams[diagType];
      if (diag) {
        tongueBox.innerHTML = diag.render();
      } else {
        tongueBox.innerHTML = '';
      }
    }

    // 音声ステータスリセット
    const statusEl = document.getElementById('recognitionResultBox');
    if (statusEl) {
      statusEl.className = 'recognition-status';
      statusEl.innerHTML = '「マイクで言ってみよう！」を押して発音してみてね！🎙️';
    }

    // 音声再生ボタン
    const playBtn = document.getElementById('modalPlayBtn');
    playBtn.onclick = () => {
      window.soundEngine.playClickSound();
      window.speechController.speakChinese(word.character, false);
    };

    const slowBtn = document.getElementById('modalSlowBtn');
    slowBtn.onclick = () => {
      window.soundEngine.playClickSound();
      window.speechController.speakChinese(word.character, true);
    };

    const tipVoiceBtn = document.getElementById('modalTipVoiceBtn');
    if (tipVoiceBtn) {
      tipVoiceBtn.onclick = () => {
        window.soundEngine.playClickSound();
        window.speechController.speakJapanese(word.tipJa);
      };
    }

    // マイクで練習するボタン
    const micBtn = document.getElementById('modalMicBtn');
    micBtn.onclick = () => this.startSpeechRecognition(word);

    // 自己申告「言えたよ！」ボタン
    const selfSuccessBtn = document.getElementById('modalSelfSuccessBtn');
    selfSuccessBtn.onclick = () => {
      this.rewardPracticeSuccess(word, 1, '上手に言えたね！ナイスチャレンジ！🌟');
    };

    modal.classList.add('show');
  }

  closeWordModal() {
    window.speechController.stopListening();
    const modal = document.getElementById('wordDetailModal');
    if (modal) modal.classList.remove('show');
    this.activeWord = null;
  }

  // 音声認識で発音チェック
  startSpeechRecognition(word) {
    const statusEl = document.getElementById('recognitionResultBox');
    const micBtn = document.getElementById('modalMicBtn');

    if (window.location.protocol === 'file:') {
      statusEl.className = 'recognition-status status-warning';
      statusEl.innerHTML = `
        ⚠️ <strong>ローカルファイル(file://)制限：</strong><br>
        ブラウザのセキュリティ仕様により、ファイル直開きではマイク認識が許可されません。<br>
        <code>http://localhost:8000</code> などのローカルサーバー経由で開くか、下の「自分で言えたよ！⭐」を押してね！
      `;
      return;
    }

    if (!window.speechController.isSpeechRecognitionSupported()) {
      statusEl.className = 'recognition-status status-warning';
      statusEl.innerHTML = `
        お使いのブラウザはマイク自動判定に対応していません。<br>
        下の「自分で言えたよ！⭐」ボタンを押して星をゲットしよう！
      `;
      return;
    }

    statusEl.className = 'recognition-status status-listening';
    statusEl.innerHTML = '👂 聞いているよ…大きな声で発音してみてね！(例: 「' + word.character + '」)';
    if (micBtn) micBtn.classList.add('mic-pulsing');

    window.speechController.listen(
      word,
      (recognizedTexts) => {
        if (micBtn) micBtn.classList.remove('mic-pulsing');
        this.evaluatePronunciation(recognizedTexts, word);
      },
      (error) => {
        if (micBtn) micBtn.classList.remove('mic-pulsing');
        console.warn('Speech Rec Error:', error);
        statusEl.className = 'recognition-status status-retry';
        
        let msg = '声がうまく聞こえなかったよ。もう一度マイクを押してハッキリ言ってみよう！👂';
        if (error === 'not-allowed') {
          msg = '⚠️ <strong>マイク権限エラー：</strong><br>Chromeのアドレスバー左側の設定アイコン（または鍵マーク）から「マイクを許可」に設定してください。';
        } else if (error === 'network') {
          msg = '⚠️ <strong>ネットワークエラー：</strong><br>Chromeの音声認識はGoogleサーバーに接続する必要があります。通信環境をご確認いただくか、下の「自分で言えたよ！⭐」を押してね！';
        } else if (error === 'no-speech') {
          msg = '音が検出されませんでした。マイク音量設定や入力デバイスを確認して、もう一度大きな声で言ってみよう！🎙️';
        } else if (error === 'audio-capture') {
          msg = '⚠️ マイク機器が見つからないか、別のアプリで使用中です。設定を確認してください。';
        }
        statusEl.innerHTML = msg;
      },
      () => {},
      () => {
        if (micBtn) micBtn.classList.remove('mic-pulsing');
      }
    );
  }

  // 発音判定ロジック
  evaluatePronunciation(recognizedTexts, word) {
    const statusEl = document.getElementById('recognitionResultBox');
    const targetClean = word.character.replace(/[，。！？\s]/g, '');

    // 認識されたテキストとマッチするか確認
    let isMatch = false;
    let bestText = recognizedTexts[0] || '';

    for (const text of recognizedTexts) {
      const clean = text.replace(/[，。！？\s]/g, '');
      if (clean.includes(targetClean) || targetClean.includes(clean)) {
        isMatch = true;
        bestText = text;
        break;
      }
    }

    if (isMatch) {
      statusEl.className = 'recognition-status status-success';
      statusEl.innerHTML = `🎉 すごい！！「${bestText}」って聞こえたよ！完璧な発音！+2⭐`;
      this.rewardPracticeSuccess(word, 2, '太棒了！完璧な発音だよ！💯');
    } else {
      statusEl.className = 'recognition-status status-retry';
      statusEl.innerHTML = `
        「${bestText || '…'}」って聞こえたよ！<br>
        もう一度ヒントを読んで挑戦してみてね！頑張ったので星1つプレゼント！⭐
      `;
      this.rewardPracticeSuccess(word, 1, '惜しい！どんどん練習して上手になろう！');
    }
  }

  // 練習成功時のごほうび付与
  rewardPracticeSuccess(word, starCount = 1, cheerMsg = '') {
    window.soundEngine.playFanfare();
    window.soundEngine.playStarSound();
    this.triggerConfetti();

    this.state.stars += starCount;
    this.state.totalEarnedStars += starCount;
    this.state.practicedWords[word.id] = (this.state.practicedWords[word.id] || 0) + 1;

    // メダルの解放判定
    this.checkMedalUnlocks(word);

    this.saveState();
    this.renderWordList();
    this.setMascotText(cheerMsg || '太棒了！発音練習クリア！星をゲットしたよ！⭐');

    // 5個たまったらガチャのお誘い
    if (this.state.stars >= 5) {
      setTimeout(() => {
        this.setRandomMascotMessage('gashaponReady');
      }, 2500);
    }
  }

  // メダル解放の自動チェック
  checkMedalUnlocks(word) {
    const addMedal = (id) => {
      if (!this.state.unlockedMedals.includes(id)) {
        this.state.unlockedMedals.push(id);
        const medal = APP_DATA.medals.find(m => m.id === id);
        if (medal) {
          setTimeout(() => {
            alert(`🏆 新しいメダルを獲得！\n【${medal.title}】\n${medal.desc}`);
            this.renderMedals();
          }, 600);
        }
      }
    };

    addMedal('m_first_voice');

    if (this.state.totalEarnedStars >= 10) {
      addMedal('m_star_10');
    }

    if (word.categoryId === 'retroflex') {
      const retroCount = Object.keys(this.state.practicedWords).filter(k => k.startsWith('w_re') || k.startsWith('w_ri') || k.startsWith('w_chi') || k.startsWith('w_shi') || k.startsWith('w_zhu') || k.startsWith('w_cha')).length;
      if (retroCount >= 2) {
        addMedal('m_retroflex');
      }
    }

    if (word.categoryId === 'umlaut_u') {
      addMedal('m_umlaut');
    }

    if (word.categoryId === 'twisters') {
      addMedal('m_twister');
    }
  }

  // ガチャボタンの状態更新
  checkGashaponButtonState() {
    const crankBtn = document.getElementById('crankButton');
    const needStarsText = document.getElementById('gashaponCostNotice');
    if (!crankBtn) return;

    if (this.state.stars >= 5 && !this.isSpinningGashapon) {
      crankBtn.disabled = false;
      crankBtn.classList.remove('btn-disabled');
      if (needStarsText) {
        needStarsText.innerHTML = '<span class="ready-badge">✨ ガチャが回せるよ！ハンドルを押そう！ ✨</span>';
      }
    } else {
      crankBtn.disabled = true;
      crankBtn.classList.add('btn-disabled');
      if (needStarsText) {
        const remaining = 5 - this.state.stars;
        needStarsText.innerHTML = `あと <strong>${remaining > 0 ? remaining : 0}</strong> 個の星で回せるよ！練習して星を集めよう！`;
      }
    }
  }

  // ガチャを回すアニメーションと処理
  spinGashapon() {
    if (this.state.stars < 5 || this.isSpinningGashapon) {
      return;
    }

    this.isSpinningGashapon = true;
    this.state.stars -= 5;
    this.saveState();
    this.checkGashaponButtonState();

    const machineEl = document.getElementById('gashaponMachine');
    const crankHandle = document.getElementById('crankHandle');
    const capsuleExit = document.getElementById('capsuleExit');

    // 1. ハンドル回転音 ＆ ガチャガチャ音
    window.soundEngine.playCrankSound();
    if (crankHandle) crankHandle.classList.add('rotating');
    if (machineEl) machineEl.classList.add('shaking');

    setTimeout(() => {
      window.soundEngine.playCrankSound();
    }, 300);

    // 2. カプセル落下
    setTimeout(() => {
      window.soundEngine.playDropSound();
      if (capsuleExit) {
        capsuleExit.classList.add('capsule-drop');
      }
    }, 700);

    // 3. 結果の表示
    setTimeout(() => {
      if (crankHandle) crankHandle.classList.remove('rotating');
      if (machineEl) machineEl.classList.remove('shaking');
      if (capsuleExit) capsuleExit.classList.remove('capsule-drop');

      this.isSpinningGashapon = false;
      this.checkGashaponButtonState();

      // 新しいシールを抽選
      const rewardSticker = this.drawSticker();
      this.showGashaponResult(rewardSticker);

      // ガチャメダルのチェック
      if (!this.state.unlockedMedals.includes('m_gashapon_first')) {
        this.state.unlockedMedals.push('m_gashapon_first');
        this.renderMedals();
      }
    }, 1300);
  }

  // シール抽選ロジック（未獲得のシールを少し優先して出やすくする優しさ設計）
  drawSticker() {
    const allStickers = APP_DATA.stickers;
    const uncollected = allStickers.filter(s => !this.state.unlockedStickers.includes(s.id));

    let chosen = null;
    // 70%の確率で未獲得のものが出るようにして子供が喜ぶ体験を強化！
    if (uncollected.length > 0 && Math.random() < 0.75) {
      chosen = uncollected[Math.floor(Math.random() * uncollected.length)];
    } else {
      chosen = allStickers[Math.floor(Math.random() * allStickers.length)];
    }

    const isNew = !this.state.unlockedStickers.includes(chosen.id);
    if (isNew) {
      this.state.unlockedStickers.push(chosen.id);
      this.saveState();
      this.renderStickerAlbum();
    }

    return { sticker: chosen, isNew };
  }

  // ガチャ結果モーダルの表示
  showGashaponResult({ sticker, isNew }) {
    window.soundEngine.playPopSound();
    window.soundEngine.playFanfare();
    this.triggerConfetti();

    const modal = document.getElementById('gashaponResultModal');
    if (!modal) return;

    const cardEl = document.getElementById('resultStickerCard');
    const newBadgeEl = document.getElementById('resultNewBadge');

    cardEl.style.background = sticker.bgGradient;
    document.getElementById('resultStickerIcon').textContent = sticker.icon;
    document.getElementById('resultStickerRarity').textContent = sticker.rarity;
    document.getElementById('resultStickerName').textContent = sticker.name;
    document.getElementById('resultStickerCnName').textContent = sticker.cnName;
    document.getElementById('resultStickerDesc').textContent = sticker.desc;
    document.getElementById('resultStickerQuote').textContent = sticker.quote;

    if (newBadgeEl) {
      newBadgeEl.style.display = isNew ? 'inline-block' : 'none';
    }

    modal.classList.add('show');
  }

  closeGashaponResultModal() {
    const modal = document.getElementById('gashaponResultModal');
    if (modal) modal.classList.remove('show');
  }

  // シール図鑑の描画
  renderStickerAlbum() {
    const grid = document.getElementById('stickerGrid');
    if (!grid) return;

    grid.innerHTML = '';
    APP_DATA.stickers.forEach(sticker => {
      const isUnlocked = this.state.unlockedStickers.includes(sticker.id);
      const card = document.createElement('div');
      card.className = `sticker-item-card ${isUnlocked ? 'unlocked' : 'locked'}`;

      if (isUnlocked) {
        card.style.background = sticker.bgGradient;
        card.innerHTML = `
          <div class="sticker-rarity">${sticker.rarity}</div>
          <div class="sticker-icon">${sticker.icon}</div>
          <div class="sticker-name">${sticker.name}</div>
          <div class="sticker-cn-name">${sticker.cnName}</div>
        `;
        card.addEventListener('click', () => {
          window.soundEngine.playClickSound();
          this.openStickerDetailModal(sticker);
        });
      } else {
        card.innerHTML = `
          <div class="sticker-rarity">???</div>
          <div class="sticker-icon lock-icon">🔒</div>
          <div class="sticker-name">まほうのシール</div>
          <div class="sticker-cn-name">ガチャでゲット！</div>
        `;
      }

      grid.appendChild(card);
    });
  }

  // シール詳細モーダル
  openStickerDetailModal(sticker) {
    const modal = document.getElementById('stickerDetailModal');
    if (!modal) return;

    const card = document.getElementById('detailStickerCard');
    card.style.background = sticker.bgGradient;
    document.getElementById('detailStickerIcon').textContent = sticker.icon;
    document.getElementById('detailStickerRarity').textContent = sticker.rarity;
    document.getElementById('detailStickerName').textContent = sticker.name;
    document.getElementById('detailStickerCnName').textContent = sticker.cnName;
    document.getElementById('detailStickerDesc').textContent = sticker.desc;
    document.getElementById('detailStickerQuote').textContent = sticker.quote;

    modal.classList.add('show');
  }

  closeStickerDetailModal() {
    const modal = document.getElementById('stickerDetailModal');
    if (modal) modal.classList.remove('show');
  }

  // メダルルームの描画
  renderMedals() {
    const container = document.getElementById('medalsContainer');
    if (!container) return;

    container.innerHTML = '';
    APP_DATA.medals.forEach(medal => {
      const isUnlocked = this.state.unlockedMedals.includes(medal.id);
      const item = document.createElement('div');
      item.className = `medal-card ${isUnlocked ? 'unlocked' : 'locked'}`;

      item.innerHTML = `
        <div class="medal-icon">${isUnlocked ? medal.icon : '🔒'}</div>
        <div class="medal-info">
          <div class="medal-title">${medal.title} <span class="medal-cn">(${medal.cnTitle})</span></div>
          <div class="medal-desc">${medal.desc}</div>
          <div class="medal-cond">条件: ${medal.condition}</div>
        </div>
        <div class="medal-status">${isUnlocked ? '獲得済み！' : '未達成'}</div>
      `;
      container.appendChild(item);
    });
  }

  // パンダ先生のメッセージ変更
  setMascotText(text) {
    const speechEl = document.getElementById('mascotSpeechBubble');
    if (speechEl) {
      speechEl.textContent = text;
      speechEl.classList.remove('bubble-pop');
      void speechEl.offsetWidth; // リフロー
      speechEl.classList.add('bubble-pop');
    }
  }

  setRandomMascotMessage(category) {
    const list = APP_DATA.mascotMessages[category] || APP_DATA.mascotMessages.welcome;
    const msg = list[Math.floor(Math.random() * list.length)];
    this.setMascotText(msg);
  }
}

// アプリ起動
document.addEventListener('DOMContentLoaded', () => {
  window.app = new ChineseLearningApp();
});
