/**
 * 発音の舌の位置・口の形イラスト（SVG動的生成モジュール）
 * 日本の子供向けにわかりやすく、かわいい断面図と口の形を描画します。
 */

const TongueDiagrams = {
  // 1. そり舌音（zh, ch, sh, r）- 舌先を丸めて上あごに近づける
  retroflex: {
    title: '👅 そり舌音（舌を軽く丸める）',
    badge: 'zh / ch / sh / r',
    tipPoint: '舌先を上あごの硬いところの手前に持ち上げて、すき間から息を出すよ！',
    render: () => `
      <div class="tongue-diagram-card">
        <div class="diagram-canvas-wrap">
          <svg viewBox="0 0 320 220" class="tongue-svg-main">
            <defs>
              <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FFEADB" />
                <stop offset="100%" stop-color="#FED0BB" />
              </linearGradient>
              <linearGradient id="tongueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#FF6B8B" />
                <stop offset="100%" stop-color="#E83E63" />
              </linearGradient>
              <filter id="glowYellow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <!-- お顔の横顔輪郭 -->
            <path d="M 50,20 C 90,20 120,40 135,70 L 150,72 C 160,72 165,85 158,95 C 150,105 152,112 162,118 C 155,128 145,130 152,142 C 156,150 150,165 135,175 C 115,190 70,195 40,195" 
                  fill="url(#skinGrad)" stroke="#E09F80" stroke-width="4" stroke-linecap="round"/>

            <!-- 鼻腔（お鼻の空気の通り道） -->
            <path d="M 125,75 Q 80,60 55,75 Q 40,85 40,110" fill="none" stroke="#FBBF24" stroke-width="6" stroke-dasharray="4 4" opacity="0.6"/>
            <text x="50" y="65" font-size="11" font-weight="bold" fill="#D97706">鼻腔（びくう）</text>

            <!-- 口腔（口の中の空間） -->
            <path d="M 148,110 Q 110,105 85,120 Q 70,140 70,180" fill="#FFF5F0" stroke="#E2A68C" stroke-width="3"/>

            <!-- 上あご・硬口蓋（こうこうがい） -->
            <path d="M 146,114 Q 115,110 95,125 Q 80,140 75,175" fill="none" stroke="#D97706" stroke-width="6" stroke-linecap="round"/>
            <text x="75" y="105" font-size="11" font-weight="bold" fill="#B45309">上あご（硬口蓋）</text>

            <!-- 上の前歯 -->
            <rect x="142" y="112" width="10" height="15" rx="3" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
            <!-- 下の前歯 -->
            <rect x="138" y="138" width="9" height="14" rx="3" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>

            <!-- そり舌（上に向かって丸まったベロ！） -->
            <path d="M 75,175 Q 90,160 100,150 Q 115,135 124,122 Q 128,116 122,116 Q 112,120 102,138 Q 90,155 75,180 Z" 
                  fill="url(#tongueGrad)" stroke="#B91C1C" stroke-width="3"/>

            <!-- 舌先フォーカスハイライト（ポイント！） -->
            <circle cx="123" cy="118" r="10" fill="#FDE047" opacity="0.8" filter="url(#glowYellow)"/>
            <circle cx="123" cy="118" r="5" fill="#EAB308"/>

            <!-- 息の流れの矢印（すき間からプシュッ！） -->
            <path d="M 105,142 Q 118,128 135,122 Q 155,120 180,122" 
                  fill="none" stroke="#0284C7" stroke-width="4" stroke-dasharray="6 3" stroke-linecap="round"/>
            <polygon points="185,122 175,116 177,128" fill="#0284C7"/>
            <text x="175" y="112" font-size="12" font-weight="bold" fill="#0284C7">息 💨</text>

            <!-- ポイント矢印＆説明吹き出し -->
            <line x1="123" y1="110" x2="160" y2="70" stroke="#E11D48" stroke-width="2" stroke-dasharray="3 3"/>
            <rect x="155" y="55" width="150" height="28" rx="8" fill="#FFE4E6" stroke="#FDA4AF" stroke-width="2"/>
            <text x="163" y="74" font-size="12" font-weight="bold" fill="#BE123C">★ 舌先を上に向けて接近！</text>

            <rect x="150" y="148" width="155" height="42" rx="8" fill="#FEF3C7" stroke="#FDE68A" stroke-width="2"/>
            <text x="158" y="165" font-size="11" font-weight="bold" fill="#92400E">日本語のラ行と違うよ！</text>
            <text x="158" y="181" font-size="11" font-weight="bold" fill="#B45309">舌先をつけずに隙間をあける</text>
          </svg>
        </div>
        <div class="diagram-footer-tips">
          <div class="tip-pill-tag">💡 発音のアクション</div>
          <p>舌先を軽くクルッと上に向けて、上あごの手前にあるふくらみに近づけます。完全にペタッとくっつけず、狭いすき間から「チー」「シー」「ルァ」と息をこすり出そう！</p>
        </div>
      </div>
    `
  },

  // 2. 魔法の「ü」（撮口呼）- お口をとがらせて「イー」
  umlaut_u: {
    title: '🐠 魔法の「ü」（チューのお口でイー）',
    badge: 'ü (yu / lü / nǚ / qù)',
    tipPoint: '口笛を吹くように唇を丸く突き出して、そのまま動かさずに「イー」！',
    render: () => `
      <div class="tongue-diagram-card">
        <div class="diagram-canvas-wrap">
          <svg viewBox="0 0 320 220" class="tongue-svg-main">
            <defs>
              <linearGradient id="skinGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FFEADB" />
                <stop offset="100%" stop-color="#FED0BB" />
              </linearGradient>
              <linearGradient id="tongueGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#FF6B8B" />
                <stop offset="100%" stop-color="#E83E63" />
              </linearGradient>
            </defs>

            <!-- 横顔輪郭（お口が前にキュッと尖っている！） -->
            <path d="M 50,20 C 90,20 120,40 135,70 L 150,72 C 160,72 165,85 158,95 C 150,105 158,110 178,115 C 182,120 176,128 178,132 C 172,138 152,142 145,152 C 140,165 130,175 110,188 C 80,195 40,195 40,195" 
                  fill="url(#skinGrad2)" stroke="#E09F80" stroke-width="4" stroke-linecap="round"/>

            <!-- 前に突き出た唇ハイライト -->
            <ellipse cx="178" cy="123" rx="14" ry="12" fill="#FDA4AF" opacity="0.6"/>

            <!-- 口腔 -->
            <path d="M 160,118 Q 115,110 90,125 Q 70,145 70,180" fill="#FFF5F0" stroke="#E2A68C" stroke-width="3"/>
            <!-- 歯 -->
            <rect x="150" y="114" width="8" height="12" rx="2" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
            <rect x="148" y="130" width="8" height="12" rx="2" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>

            <!-- 舌（舌の位置は『イ』のように前が高く盛り上がる！） -->
            <path d="M 75,175 Q 90,165 110,135 Q 125,122 142,124 Q 135,138 120,155 Q 95,175 75,180 Z" 
                  fill="url(#tongueGrad2)" stroke="#B91C1C" stroke-width="3"/>

            <!-- 正面から見たタコさん唇のミニイラスト -->
            <g transform="translate(195, 45)">
              <rect x="0" y="0" width="110" height="95" rx="12" fill="#F0FDFA" stroke="#99F6E4" stroke-width="2"/>
              <text x="14" y="22" font-size="11" font-weight="bold" fill="#0D9488">正面の口の形</text>
              <!-- 丸い唇 -->
              <ellipse cx="55" cy="55" rx="34" ry="24" fill="#FDA4AF" stroke="#F43F5E" stroke-width="3"/>
              <!-- 丸い穴（口笛の形） -->
              <ellipse cx="55" cy="55" rx="14" ry="14" fill="#881337"/>
              <circle cx="55" cy="55" r="9" fill="#000000"/>
              <text x="20" y="88" font-size="10" font-weight="bold" fill="#0F766E">丸くすぼめる！</text>
            </g>

            <!-- 息とポイント説明 -->
            <path d="M 142,124 Q 165,122 185,122" fill="none" stroke="#0D9488" stroke-width="4" stroke-dasharray="4 2"/>
            <polygon points="190,122 182,118 182,126" fill="#0D9488"/>

            <rect x="150" y="152" width="158" height="42" rx="8" fill="#CCFBF1" stroke="#5EEAD4" stroke-width="2"/>
            <text x="158" y="169" font-size="11" font-weight="bold" fill="#115E59">★ 唇を絶対に崩さない！</text>
            <text x="158" y="185" font-size="10" font-weight="bold" fill="#0F766E">「う」の唇のまま「イー」と発音</text>
          </svg>
        </div>
        <div class="diagram-footer-tips">
          <div class="tip-pill-tag">💡 発音のアクション</div>
          <p>口笛を吹くときのように唇をきゅっと丸く突き出します。そのタコさんの唇を指で固定したまま、口の中は「イー」と言うつもりで声を出すと、きれいな「ü」の音になるよ！</p>
        </div>
      </div>
    `
  },

  // 3. 唇歯音「f」- 上の前歯で下唇を軽くタッチ
  f_sound: {
    title: '✈️ 唇歯音「f」（前歯で下唇をチョン）',
    badge: 'f (fēi / fēng / fàn)',
    tipPoint: '上の前歯を下唇の内側に軽く当てて、すき間から息をフーッと吹く！',
    render: () => `
      <div class="tongue-diagram-card">
        <div class="diagram-canvas-wrap">
          <svg viewBox="0 0 320 220" class="tongue-svg-main">
            <defs>
              <linearGradient id="skinGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FFEADB" />
                <stop offset="100%" stop-color="#FED0BB" />
              </linearGradient>
              <linearGradient id="tongueGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#FF6B8B" />
                <stop offset="100%" stop-color="#E83E63" />
              </linearGradient>
            </defs>

            <!-- 横顔輪郭 -->
            <path d="M 50,20 C 90,20 120,40 135,70 L 150,72 C 160,72 165,85 158,95 C 150,105 152,112 160,116 C 152,122 142,128 150,138 C 152,146 148,162 135,175 C 115,190 70,195 40,195" 
                  fill="url(#skinGrad3)" stroke="#E09F80" stroke-width="4" stroke-linecap="round"/>

            <!-- 口腔 -->
            <path d="M 148,112 Q 110,105 85,120 Q 70,140 70,180" fill="#FFF5F0" stroke="#E2A68C" stroke-width="3"/>

            <!-- 舌（舌はリラックスして下の方にある） -->
            <path d="M 75,175 Q 95,160 115,150 Q 130,145 138,146 Q 125,160 100,175 75,180 Z" 
                  fill="url(#tongueGrad3)" stroke="#B91C1C" stroke-width="3"/>

            <!-- 上の前歯（少し前に出ている） -->
            <rect x="146" y="114" width="11" height="18" rx="3" fill="#FFFFFF" stroke="#64748B" stroke-width="2.5"/>

            <!-- 下唇（上の前歯に軽く触れている！） -->
            <path d="M 140,138 Q 148,128 154,130 Q 158,136 150,144 Z" fill="#FB7185" stroke="#E11D48" stroke-width="2"/>

            <!-- 接触ハイライト -->
            <circle cx="151" cy="130" r="9" fill="#FDE047" opacity="0.85"/>
            <circle cx="151" cy="130" r="4" fill="#D97706"/>

            <!-- 息の吹き出し矢印 -->
            <path d="M 130,135 Q 148,128 175,126 Q 195,124 210,126" 
                  fill="none" stroke="#EA580C" stroke-width="4" stroke-dasharray="5 3" stroke-linecap="round"/>
            <polygon points="216,126 206,120 208,132" fill="#EA580C"/>
            <text x="180" y="115" font-size="12" font-weight="bold" fill="#EA580C">摩擦の息 💨</text>

            <!-- 説明ポップアップ -->
            <rect x="155" y="45" width="150" height="46" rx="8" fill="#FFF7ED" stroke="#FED7AA" stroke-width="2"/>
            <text x="163" y="64" font-size="11" font-weight="bold" fill="#C2410C">★ 前歯で下唇にタッチ！</text>
            <text x="163" y="80" font-size="10" font-weight="bold" fill="#EA580C">強く噛まずにそっと触れる</text>

            <rect x="150" y="156" width="155" height="42" rx="8" fill="#FEF3C7" stroke="#FDE68A" stroke-width="2"/>
            <text x="158" y="173" font-size="11" font-weight="bold" fill="#92400E">日本語の「ふ」との違い</text>
            <text x="158" y="189" font-size="10" font-weight="bold" fill="#B45309">日本の「ふ」は唇が触れないよ</text>
          </svg>
        </div>
        <div class="diagram-footer-tips">
          <div class="tip-pill-tag">💡 発音のアクション</div>
          <p>上の前歯を下唇の内側に軽くあてて、そのすき間から息を「フーーッ」と勢いよく出します。日本語の「ふ」は唇を触れずに息を出しますが、中国語の「f」は前歯と唇のタッチが大切！</p>
        </div>
      </div>
    `
  },

  // 4. 前鼻音「-n」- 舌先を上の前歯の裏につけて口を閉じる
  nasal_n: {
    title: '👃 前鼻音「-n」（舌先を前歯の裏につける）',
    badge: '-n (xīn / mén / dàn / yán)',
    tipPoint: '「ん」と言いながら、舌先を上前歯の裏にペタッとくっつけて息を鼻へ！',
    render: () => `
      <div class="tongue-diagram-card">
        <div class="diagram-canvas-wrap">
          <svg viewBox="0 0 320 220" class="tongue-svg-main">
            <defs>
              <linearGradient id="skinGrad4" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FFEADB" />
                <stop offset="100%" stop-color="#FED0BB" />
              </linearGradient>
              <linearGradient id="tongueGrad4" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#FF6B8B" />
                <stop offset="100%" stop-color="#E83E63" />
              </linearGradient>
            </defs>

            <!-- 横顔 -->
            <path d="M 50,20 C 90,20 120,40 135,70 L 150,72 C 160,72 165,85 158,95 C 150,105 152,112 162,118 C 155,128 145,130 152,142 C 156,150 150,165 135,175 C 115,190 70,195 40,195" 
                  fill="url(#skinGrad4)" stroke="#E09F80" stroke-width="4" stroke-linecap="round"/>

            <!-- 口腔 -->
            <path d="M 148,112 Q 110,105 85,120 Q 70,140 70,180" fill="#FFF5F0" stroke="#E2A68C" stroke-width="3"/>
            <!-- 歯 -->
            <rect x="144" y="112" width="9" height="15" rx="2" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
            <rect x="140" y="138" width="9" height="14" rx="2" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>

            <!-- 舌先が上の前歯の裏にペタッと完全密着！ -->
            <path d="M 75,175 Q 90,165 105,150 Q 120,135 144,124 Q 138,138 120,155 Q 95,175 75,180 Z" 
                  fill="url(#tongueGrad4)" stroke="#B91C1C" stroke-width="3"/>

            <!-- 密着ポイント -->
            <ellipse cx="144" cy="122" rx="9" ry="7" fill="#FDE047" opacity="0.9"/>
            <circle cx="144" cy="122" r="4" fill="#D97706"/>

            <!-- お口の出口はブロック ✕ -->
            <text x="160" y="130" font-size="16" font-weight="bold" fill="#DC2626">✕ 口はストップ！</text>

            <!-- 鼻腔へ抜ける矢印（緑の点線） -->
            <path d="M 85,145 Q 75,100 85,75 Q 105,65 130,70 L 155,75" 
                  fill="none" stroke="#16A34A" stroke-width="4" stroke-dasharray="6 3" stroke-linecap="round"/>
            <polygon points="160,76 150,71 152,82" fill="#16A34A"/>
            <text x="65" y="60" font-size="11" font-weight="bold" fill="#15803D">音が鼻から抜ける！🎵</text>

            <rect x="150" y="155" width="158" height="45" rx="8" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="2"/>
            <text x="158" y="173" font-size="11" font-weight="bold" fill="#166534">★ 案内（あんない）の「ん」</text>
            <text x="158" y="189" font-size="10" font-weight="bold" fill="#15803D">舌で前歯の裏をしっかり塞ぐ！</text>
          </svg>
        </div>
        <div class="diagram-footer-tips">
          <div class="tip-pill-tag">💡 発音のアクション</div>
          <p>日本語の「あんない」「しんねん」の「ん」と同じ！舌の先を上の前歯の裏にペタッと貼り付けて、口からの息をストップさせ、鼻から「ン〜」と声を響かせます。</p>
        </div>
      </div>
    `
  },

  // 5. 後鼻音「-ng」- 口を開けたまま、舌の奥を持ち上げて鼻に響かせる
  nasal_ng: {
    title: '👃 後鼻音「-ng」（口を開けて喉の奥を塞ぐ）',
    badge: '-ng (xīng / yáng / bīng / fàng)',
    tipPoint: '口を開けたまま舌先はどこにも触れず、喉の奥を持ち上げて鼻へ！',
    render: () => `
      <div class="tongue-diagram-card">
        <div class="diagram-canvas-wrap">
          <svg viewBox="0 0 320 220" class="tongue-svg-main">
            <defs>
              <linearGradient id="skinGrad5" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FFEADB" />
                <stop offset="100%" stop-color="#FED0BB" />
              </linearGradient>
              <linearGradient id="tongueGrad5" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#FF6B8B" />
                <stop offset="100%" stop-color="#E83E63" />
              </linearGradient>
            </defs>

            <!-- 横顔 -->
            <path d="M 50,20 C 90,20 120,40 135,70 L 150,72 C 160,72 165,85 158,95 C 150,105 152,112 165,118 C 155,128 145,130 155,145 C 158,155 150,165 135,175 C 115,190 70,195 40,195" 
                  fill="url(#skinGrad5)" stroke="#E09F80" stroke-width="4" stroke-linecap="round"/>

            <!-- 口腔（口は少し大きめに開いている） -->
            <path d="M 148,112 Q 110,105 85,120 Q 70,140 70,180" fill="#FFF5F0" stroke="#E2A68C" stroke-width="3"/>
            <rect x="146" y="112" width="9" height="15" rx="2" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
            <rect x="142" y="142" width="9" height="14" rx="2" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>

            <!-- 舌（舌の奥・付け根が高く持ち上がって軟口蓋にくっつく！） -->
            <path d="M 75,175 Q 80,135 98,122 Q 115,135 125,148 Q 110,165 95,175 75,180 Z" 
                  fill="url(#tongueGrad5)" stroke="#B91C1C" stroke-width="3"/>

            <!-- 舌先は下で浮いていて、前歯には触れない！ -->
            <circle cx="125" cy="148" r="6" fill="#93C5FD" stroke="#2563EB" stroke-width="2"/>
            <text x="135" y="152" font-size="10" font-weight="bold" fill="#1D4ED8">舌先は触れない！</text>

            <!-- 喉の奥の密着ハイライト -->
            <ellipse cx="96" cy="122" rx="9" ry="8" fill="#FDE047" opacity="0.9"/>
            <circle cx="96" cy="122" r="4" fill="#D97706"/>

            <!-- 鼻腔へ抜ける矢印 -->
            <path d="M 80,140 Q 75,100 85,75 Q 105,65 130,70 L 155,75" 
                  fill="none" stroke="#7C3AED" stroke-width="4" stroke-dasharray="6 3" stroke-linecap="round"/>
            <polygon points="160,76 150,71 152,82" fill="#7C3AED"/>
            <text x="65" y="60" font-size="11" font-weight="bold" fill="#6D28D9">鼻の奥に響く！🔔</text>

            <rect x="150" y="162" width="158" height="42" rx="8" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="2"/>
            <text x="158" y="179" font-size="11" font-weight="bold" fill="#5B21B6">★ リンゴの「ん」</text>
            <text x="158" y="195" font-size="10" font-weight="bold" fill="#6D28D9">英語の「king」のように抜く！</text>
          </svg>
        </div>
        <div class="diagram-footer-tips">
          <div class="tip-pill-tag">💡 発音のアクション</div>
          <p>日本語の「りんご」「まんが」を言うときの「ん」や、英語の「sing」「king」と同じ！口を開けたまま舌先をどこにもつけず、喉の奥を持ち上げて鐘を鳴らすように鼻腔へ「ーング」と響かせよう！</p>
        </div>
      </div>
    `
  },

  // 6. 平舌音（z, c, s）との比較用（舌を平らにする）
  flat_s: {
    title: '😊 平舌音（舌を平らにまっすぐ）',
    badge: 'z / c / s (sì / sān)',
    tipPoint: 'ニコッと笑って、舌先を下の前歯の裏あたりに平らに伸ばす！',
    render: () => `
      <div class="tongue-diagram-card">
        <div class="diagram-canvas-wrap">
          <svg viewBox="0 0 320 220" class="tongue-svg-main">
            <defs>
              <linearGradient id="skinGrad6" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FFEADB" />
                <stop offset="100%" stop-color="#FED0BB" />
              </linearGradient>
              <linearGradient id="tongueGrad6" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#FF6B8B" />
                <stop offset="100%" stop-color="#E83E63" />
              </linearGradient>
            </defs>

            <!-- 横顔 -->
            <path d="M 50,20 C 90,20 120,40 135,70 L 150,72 C 160,72 165,85 158,95 C 150,105 152,112 162,118 C 155,128 145,130 152,142 C 156,150 150,165 135,175 C 115,190 70,195 40,195" 
                  fill="url(#skinGrad6)" stroke="#E09F80" stroke-width="4" stroke-linecap="round"/>

            <path d="M 148,112 Q 110,105 85,120 Q 70,140 70,180" fill="#FFF5F0" stroke="#E2A68C" stroke-width="3"/>
            <rect x="144" y="112" width="9" height="15" rx="2" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>
            <rect x="142" y="136" width="9" height="14" rx="2" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/>

            <!-- 舌（丸めず、平らにまっすぐ伸ばしている！） -->
            <path d="M 75,175 Q 95,155 120,144 Q 138,136 138,134 Q 128,148 105,165 75,180 Z" 
                  fill="url(#tongueGrad6)" stroke="#B91C1C" stroke-width="3"/>

            <circle cx="138" cy="134" r="8" fill="#FDE047" opacity="0.85"/>

            <path d="M 125,138 Q 140,132 175,130" fill="none" stroke="#2563EB" stroke-width="4" stroke-dasharray="5 3"/>
            <polygon points="180,130 170,125 172,136" fill="#2563EB"/>
            <text x="175" y="122" font-size="12" font-weight="bold" fill="#2563EB">スーッ 💨</text>

            <rect x="150" y="55" width="158" height="42" rx="8" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2"/>
            <text x="158" y="72" font-size="11" font-weight="bold" fill="#1E40AF">★ 舌を丸めない！</text>
            <text x="158" y="88" font-size="10" font-weight="bold" fill="#2563EB">歯の裏に平らにまっすぐ</text>
          </svg>
        </div>
        <div class="diagram-footer-tips">
          <div class="tip-pill-tag">💡 発音のアクション</div>
          <p>「四 (sì)」などの平舌音は、舌を丸めずに口角を横に引いて平らにします。そり舌音「十 (shí)」と交互に練習して、舌の動きをマスターしよう！</p>
        </div>
      </div>
    `
  }
};

// 単語のIDやカテゴリから対応する舌の位置イラストのタイプを返すヘルパー
function getDiagramTypeForWord(word) {
  if (word.categoryId === 'retroflex') return 'retroflex';
  if (word.categoryId === 'umlaut_u') return 'umlaut_u';
  if (word.categoryId === 'f_sound') return 'f_sound';
  if (word.categoryId === 'nasal') {
    // -n と -ng の判定
    if (word.pinyin.includes('ng')) return 'nasal_ng';
    return 'nasal_n';
  }
  if (word.categoryId === 'twisters') {
    if (word.id === 'tw_sishi') return 'retroflex';
    return 'retroflex';
  }
  // デフォルト
  return 'retroflex';
}

window.TongueDiagrams = TongueDiagrams;
window.getDiagramTypeForWord = getDiagramTypeForWord;
