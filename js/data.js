/**
 * 日本の子供向け中国語発音学習アプリ - データ定義
 * 中国語の難しい発音・面白い言葉・早口言葉・ガチャ図鑑
 */

const APP_DATA = {
  // カテゴリー一覧
  categories: [
    {
      id: 'retroflex',
      name: 'そり舌音の冒険',
      subtitle: '舌をクルッと丸める音 (zh / ch / sh / r)',
      icon: '👅',
      color: '#FF6B6B',
      desc: '日本語にない「舌を軽く丸めて出す音」だよ！パンダ先生と一緒に舌を鍛えよう！'
    },
    {
      id: 'umlaut_u',
      name: '魔法の「ü」ワールド',
      subtitle: 'お口をとがらせて「イー」 (ü)',
      icon: '🐠',
      color: '#4ECDC4',
      desc: '日本語の「う」とは違う！口をすぼめてチューの口で「イー」と発音する不思議な音！'
    },
    {
      id: 'f_sound',
      name: '前歯チョン「f」の術',
      subtitle: '前歯で下唇をかるくタッチ (f vs h)',
      icon: '✈️',
      color: '#FFA07A',
      desc: '日本語の「ふ」は唇を合わせないけれど、中国語の「f」は前歯で下唇を軽く噛むよ！'
    },
    {
      id: 'nasal',
      name: 'お鼻にぬける音探検',
      subtitle: '前鼻音 (-n) と 後鼻音 (-ng)',
      icon: '👃',
      color: '#A06CD5',
      desc: '日本語の「ん」は実は2種類ある！？舌を前歯につける「n」と、口を開けたまま鼻に響かせる「ng」！'
    },
    {
      id: 'tones',
      name: '声調ジェットコースター',
      subtitle: '4つの音の高さ（四声・しせい）',
      icon: '🎢',
      color: '#FFD166',
      desc: '音の上がり下がりで意味がガラリと変わるよ！歌うようにリズムにのって声を出そう！'
    },
    {
      id: 'fun_words',
      name: 'おもしろ言葉ランド',
      subtitle: 'かわいいオノマトペ＆おいしい中国語',
      icon: '🥟',
      color: '#06D6A0',
      desc: '動物の鳴き声や美味しい食べ物、ぷるぷる・キラキラな楽しい言葉がいっぱい！'
    },
    {
      id: 'twisters',
      name: '早口言葉（早口チャレンジ）',
      subtitle: 'ペラペラを目指すスーパーステージ！',
      icon: '⚡',
      color: '#118AB2',
      desc: '中国の子供たちもみんな練習する有名な早口言葉！言えたらキミは発音マスター！'
    }
  ],

  // 単語データ
  words: [
    // 1. そり舌音 (zh, ch, sh, r)
    {
      id: 'w_re',
      categoryId: 'retroflex',
      character: '热',
      pinyin: 'rè',
      tone: 4,
      meaning: '暑い / 熱い',
      kana: 'ルァ（熱い）',
      emoji: '🔥',
      funFact: '日本人が一番苦戦する「r」音！「レ」ではなく、舌を丸めて喉の奥から「ルァ！」と力強く落とすよ。',
      tipJa: '【発音のコツ】舌先を上あごの奥に丸めて近づけ、舌を震わせるようにして「惹（rè）！」と言ってみよう。日本語のラ行とは全然違うよ！',
      exampleSentence: '今天好热！(Jīntiān hǎo rè! - 今日はすごく暑い！)'
    },
    {
      id: 'w_ri',
      categoryId: 'retroflex',
      character: '日',
      pinyin: 'rì',
      tone: 4,
      meaning: '太陽 / ひにち',
      kana: 'リー（太陽）',
      emoji: '☀️',
      funFact: '「日本」は中国語で「Rìběn（リーベン）」。自分の国をかっこよく発音してみよう！',
      tipJa: '【発音のコツ】舌を少し後ろに引いて丸め、唇を丸めずに「ジー」と「リー」の中間のような摩擦音を出すよ。',
      exampleSentence: '太阳出来了！(Tàiyáng chūlai le! - 太陽が出てきたよ！)'
    },
    {
      id: 'w_chi',
      categoryId: 'retroflex',
      character: '吃',
      pinyin: 'chī',
      tone: 1,
      meaning: '食べる',
      kana: 'チー（食べる）',
      emoji: '🍙',
      funFact: '「七 (qī)」と間違えやすい！「吃 (chī)」は舌を丸めて「チー」、「七」はニコッと笑って「チー」！',
      tipJa: '【発音のコツ】舌先を丸めて上の歯茎の奥に当て、息を勢いよくプシュッと吹き出すように「チー」！平らに高く伸ばそう。',
      exampleSentence: '吃饭了！(Chī fàn le! - ごはん食べるよー！)'
    },
    {
      id: 'w_shizi',
      categoryId: 'retroflex',
      character: '狮子',
      pinyin: 'shī zi',
      tone: 1,
      meaning: 'ライオン',
      kana: 'シーツー（ライオン）',
      emoji: '🦁',
      funFact: '「西瓜 (xīguā)」の「xī」は平らな「シ」、「狮子」の「shī」は舌を丸めたかっこいい「シ」！',
      tipJa: '【発音のコツ】英語の「シュッ」と言うときの口で、舌先を上に持ち上げて息をシュ〜と摩擦させて出そう！',
      exampleSentence: '大狮子在咆哮！(Dà shīzi zài páoxiào! - 大きなライオンが吠えてる！)'
    },
    {
      id: 'w_zhu',
      categoryId: 'retroflex',
      character: '猪',
      pinyin: 'zhū',
      tone: 1,
      meaning: 'ブタ',
      kana: 'ジュー（ブタ）',
      emoji: '🐷',
      funFact: '中国の干支の「イノシシ年」は、実は「ブタ年（猪年）」なんだよ！かわいいブタさん！',
      tipJa: '【発音のコツ】舌先を丸めて上あごにしっかりつけてから、息を少し漏らしながら「ジュー」と発音しよう！',
      exampleSentence: '小猪胖乎乎！(Xiǎozhū pànghūhū! - 子豚ちゃんぷくぷく！)'
    },
    {
      id: 'w_cha',
      categoryId: 'retroflex',
      character: '茶',
      pinyin: 'chá',
      tone: 2,
      meaning: 'お茶',
      kana: 'チャー（お茶）',
      emoji: '🍵',
      funFact: '日本語の「お茶」も中国語の「茶」から来たよ。第2声だから「えっ！？」と上がるように「チャー⤴」！',
      tipJa: '【発音のコツ】舌を丸めて息を強く出しながら、音を下から上にグイーンと引き上げよう！',
      exampleSentence: '喝一杯绿茶。(Hē yì bēi lǜchá. - 緑茶を一杯飲む。)'
    },

    // 2. 魔法の「ü」(撮口呼)
    {
      id: 'w_yu',
      categoryId: 'umlaut_u',
      character: '鱼',
      pinyin: 'yú',
      tone: 2,
      meaning: 'さかな',
      kana: 'ユィー（魚）',
      emoji: '🐟',
      funFact: '日本語の「ゆ」と言ってしまうと通じない！お魚が水面でパクパクするような特別な口の形！',
      tipJa: '【発音のコツ】口笛を吹くように唇をとがらせて「ウ」の形にし、そのまま唇を絶対に動かさずに「イー」と声を出すよ！',
      exampleSentence: '小鱼在水里游。(Xiǎoyú zài shuǐ lǐ yóu. - 小魚が水の中を泳いでるよ。)'
    },
    {
      id: 'w_lu',
      categoryId: 'umlaut_u',
      character: '绿',
      pinyin: 'lǜ',
      tone: 4,
      meaning: '緑色（みどり）',
      kana: 'リュィ（緑）',
      emoji: '🥬',
      funFact: '「路 (lù - みち)」と「绿 (lǜ - みどり)」の発音の違いに要注意！üの唇をキープしよう！',
      tipJa: '【発音のコツ】「リュ」ではなく、尖らせた口のまま上から鋭く落として「リュィッ！」と言ってみてね。',
      exampleSentence: '绿色的青蛙。(Lǜsè de qīngwā. - 緑色のカエル。)'
    },
    {
      id: 'w_yu_rain',
      categoryId: 'umlaut_u',
      character: '雨',
      pinyin: 'yǔ',
      tone: 3,
      meaning: '雨（あめ）',
      kana: 'ユィ〜（雨）',
      emoji: '🌧️',
      funFact: '第3声だから低く沈み込んでから少し上がるよ。傘をさしながら言ってみよう！',
      tipJa: '【発音のコツ】タコさんの口で唇をすぼめたまま、低〜い声から「ユィ〜」と発音しよう！',
      exampleSentence: '外面下大雨了。(Wàimiàn xià dàyǔ le. - お外は大雨が降っているよ。)'
    },
    {
      id: 'w_qu',
      categoryId: 'umlaut_u',
      character: '去',
      pinyin: 'qù',
      tone: 4,
      meaning: '行く',
      kana: 'チュィ（行く）',
      emoji: '🏃',
      funFact: 'ピンインで「u」と書いてあるけど、q, j, xの後ろは全部「ü」の仲間なんだよ！',
      tipJa: '【発音のコツ】口を丸くすぼめて、勢いよく息を吹き出しながら「チュィッ！」と上から落とすよ！',
      exampleSentence: '我们去公园！(Wǒmen qù gōngyuán! - 公園に行こう！)'
    },

    // 3. f音 vs h音 (前歯で下唇)
    {
      id: 'w_feiji',
      categoryId: 'f_sound',
      character: '飞机',
      pinyin: 'fēi jī',
      tone: 1,
      meaning: 'ひこうき',
      kana: 'フェイジー（飛行機）',
      emoji: '✈️',
      funFact: '日本語の「ふぇいじー」だと唇が触れないけど、中国語の「f」は前歯で下唇を軽く噛むのがルール！',
      tipJa: '【発音のコツ】上の前歯で下唇を軽く押さえて、そのすき間から息を「フーーッ」と漏らしながら「fēi」！',
      exampleSentence: '看！天上有一架飞机！(Kàn! Tiānshàng yǒu yí jià fēijī! - 見て！空に飛行機がいる！)'
    },
    {
      id: 'w_feng',
      categoryId: 'f_sound',
      character: '风',
      pinyin: 'fēng',
      tone: 1,
      meaning: '風（かぜ）',
      kana: 'フォン（風）',
      emoji: '🍃',
      funFact: '春のそよ風のように爽やかに！前歯を下唇に当てるのを忘れずに！',
      tipJa: '【発音のコツ】下唇に歯をチョンと当てて「フォン」。日本語の「ほん」にならないように注意！',
      exampleSentence: '微风吹过来。(Wēifēng chuī guòlai. - そよ風が吹いてきたよ。)'
    },
    {
      id: 'w_fan',
      categoryId: 'f_sound',
      character: '饭',
      pinyin: 'fàn',
      tone: 4,
      meaning: 'ごはん',
      kana: 'ファン（ご飯）',
      emoji: '🍚',
      funFact: '「米饭 (mǐfàn)」はお米のごはん。「吃饭了吗？」は中国で「元気？」のあいさつでもあるよ！',
      tipJa: '【発音のコツ】上の歯で下唇に触れた状態から、パッと離しながら上から強く「ファン！」と叩き落とそう！',
      exampleSentence: '我要吃米饭！(Wǒ yào chī mǐfàn! - ごはん食べたい！)'
    },
    {
      id: 'w_hua_vs_fa',
      categoryId: 'f_sound',
      character: '花',
      pinyin: 'huā',
      tone: 1,
      meaning: 'お花（h音）',
      kana: 'ホワ（花）',
      emoji: '🌸',
      funFact: '「花 (huā)」は喉から息を出す「h」音。「发 (fā)」は前歯を下唇に当てる「f」音。聞き分けよう！',
      tipJa: '【発音のコツ】「花 (huā)」は唇に歯を当てないよ！喉の奥から息をふわっと出して「ホワー」と歌おう。',
      exampleSentence: '春天开满了鲜花。(Chūntiān kāimǎn le xiānhuā. - 春にお花がいっぱい咲いたよ。)'
    },

    // 4. 前鼻音 (-n) vs 後鼻音 (-ng)
    {
      id: 'w_xin',
      categoryId: 'nasal',
      character: '心',
      pinyin: 'xīn',
      tone: 1,
      meaning: 'こころ / ハート',
      kana: 'シン（舌先をつける）',
      emoji: '❤️',
      funFact: '「-n」で終わる音は、英語の「in」や日本語の「案内（あんない）」の「ん」と同じで舌が前歯の後ろにつくよ！',
      tipJa: '【発音のコツ】「シー」と言ったあと、舌先を上の前歯の裏にペタッとくっつけて音を止めよう！',
      exampleSentence: '我很开心！(Wǒ hěn kāixīn! - すっごく嬉しい！)'
    },
    {
      id: 'w_xing',
      categoryId: 'nasal',
      character: '星',
      pinyin: 'xīng',
      tone: 1,
      meaning: 'ほし（スター）',
      kana: 'シン（口を開けたまま鼻へ）',
      emoji: '⭐',
      funFact: '「-ng」で終わる音は、英語の「sing」のように口を開けたまま喉の奥を閉じて鼻に響かせるよ！',
      tipJa: '【発音のコツ】口を半開きにしたまま舌先をどこにもつけず、喉の奥を持ち上げて鼻から「ーング」と抜こう！',
      exampleSentence: '天上有很多星星。(Tiānshàng yǒu hěn duō xīngxing. - 空に星がたくさんあるよ。)'
    },
    {
      id: 'w_yang',
      categoryId: 'nasal',
      character: '羊',
      pinyin: 'yáng',
      tone: 2,
      meaning: 'ひつじ',
      kana: 'ヤン（鼻に抜ける）',
      emoji: '🐑',
      funFact: '「盐 (yán - しお)」は舌を歯につける！「羊 (yáng)」は鼻の奥に響かせて下から上に「ヤン⤴」！',
      tipJa: '【発音のコツ】口を大きめに開けて、声を鼻腔（びくう）に共鳴させながら「ヤーン⤴」と上げよう！',
      exampleSentence: '小羊咩咩叫。(Xiǎoyáng miēmiē jiào. - 小羊がメェメェ鳴いてるよ。)'
    },
    {
      id: 'w_men',
      categoryId: 'nasal',
      character: '门',
      pinyin: 'mén',
      tone: 2,
      meaning: 'ドア / もん',
      kana: 'メン（舌先タッチ）',
      emoji: '🚪',
      funFact: '「门 (mén)」と「梦 (mèng - ゆめ)」の違い。门はしっかり舌先で前歯を塞ぐよ！',
      tipJa: '【発音のコツ】「メ」と言ったあと、舌先を上前歯の裏にピタッと押し当てて鼻から息を抜くよ。',
      exampleSentence: '请开门！(Qǐng kāimén! - ドアを開けてください！)'
    },

    // 5. 声調ジェットコースター (四声)
    {
      id: 'w_ma_1',
      categoryId: 'tones',
      character: '妈',
      pinyin: 'mā',
      tone: 1,
      meaning: 'お母さん（第1声）',
      kana: 'マー（高くて平ら）',
      emoji: '👩',
      funFact: '第1声はドレミの「ソ」の高さ！救急車の「ピーポー」の「ピー」のように高くて平らにキープ！',
      tipJa: '【発音のコツ】頭のてっぺんから音を出すイメージで、高さを変えずに長めに「マ〜〜」とキープ！',
      exampleSentence: '我爱妈妈。(Wǒ ài māma. - お母さん大好き。)'
    },
    {
      id: 'w_ma_2',
      categoryId: 'tones',
      character: '麻',
      pinyin: 'má',
      tone: 2,
      meaning: 'アサ / しびれる（第2声）',
      kana: 'マー⤴（びっくり疑問）',
      emoji: '🌿',
      funFact: '第2声はびっくりしたときの「えっ！？」の音！下から急上昇するよ！',
      tipJa: '【発音のコツ】お友達に「ええっ！？」と聞き返すように、真ん中から高いところへ一気に駆け上がろう！',
      exampleSentence: '麻雀在树上唱歌。(Máquè zài shù shàng chànggē. - スズメが木の上で歌ってる。)'
    },
    {
      id: 'w_ma_3',
      categoryId: 'tones',
      character: '马',
      pinyin: 'mǎ',
      tone: 3,
      meaning: 'うま（第3声）',
      kana: 'マァ〜⤴（谷底ダイブ）',
      emoji: '🐎',
      funFact: '第3声は一番低い音！がっかりして「あ〜あ…」とため息をつくように低く落としてから少し戻すよ。',
      tipJa: '【発音のコツ】喉の底までぐ〜っと音を下げて、最後にちょっとだけポンと浮かび上がらせよう！',
      exampleSentence: '小马跑得快。(Xiǎomǎ pǎo de kuài. - 小馬は走るのが速いよ。)'
    },
    {
      id: 'w_ma_4',
      categoryId: 'tones',
      character: '骂',
      pinyin: 'mà',
      tone: 4,
      meaning: '叱る / おこる（第4声）',
      kana: 'マッ！（上からドン！）',
      emoji: '😤',
      funFact: '第4声はカラスが「カァッ！」と鳴くように、最高音から地面に叩き落とす力強い音！',
      tipJa: '【発音のコツ】空手チョップをするみたいに、高いところから「マッ！」と勢いよく一気に落とそう！',
      exampleSentence: '妈妈不骂人。(Māma bú mà rén. - お母さんは怒ったりしないよ。)'
    },
    {
      id: 'w_nihao',
      categoryId: 'tones',
      character: '你好',
      pinyin: 'nǐ hǎo',
      tone: 3,
      meaning: 'こんにちは（変調マジック）',
      kana: 'ニーハオ（実は2声+3声！）',
      emoji: '👋',
      funFact: '第3声（nǐ）と第3声（hǎo）が並ぶと、前の「nǐ」が第2声（ní）に変身する魔法のルール！',
      tipJa: '【発音のコツ】「ní hǎo（ニ⤴ ハオ⤵⤴）」とリズムよく言ってみよう！中国語の超基本あいさつ！',
      exampleSentence: '你好，新朋友！(Nǐ hǎo, xīn péngyou! - こんにちは、新しいお友達！)'
    },

    // 6. おもしろ言葉・オノマトペ
    {
      id: 'w_miao',
      categoryId: 'fun_words',
      character: '喵喵',
      pinyin: 'miāo miāo',
      tone: 1,
      meaning: 'ニャーニャー（猫のなき声）',
      kana: 'ミャオミャオ',
      emoji: '🐱',
      funFact: '中国のネコちゃんも「ミャオミャオ」と鳴くよ！世界共通のかわいさ！',
      tipJa: '【発音のコツ】猫ちゃんになりきって、可愛く高めの声で「ミャオ〜ミャオ〜」と鳴いてみてね！',
      exampleSentence: '小猫喵喵叫。(Xiǎomāo miāomiāo jiào. - 子猫がニャーニャー鳴いてる。)'
    },
    {
      id: 'w_wang',
      categoryId: 'fun_words',
      character: '汪汪',
      pinyin: 'wāng wāng',
      tone: 1,
      meaning: 'ワンワン（犬のなき声）',
      kana: 'ワンワン',
      emoji: '🐶',
      funFact: '日本のワンワンとほぼ同じ！でも中国語の「wāng」は鼻の奥に響く豊かな音だよ！',
      tipJa: '【発音のコツ】口を大きく開けて元気に「ワン！ワン！」とお腹から声を出そう！',
      exampleSentence: '大狗汪汪叫。(Dàgǒu wāngwāng jiào. - 大きな犬がワンワン吠えてるよ。)'
    },
    {
      id: 'w_gulu',
      categoryId: 'fun_words',
      character: '咕噜噜',
      pinyin: 'gū lū lū',
      tone: 1,
      meaning: 'ゴロゴロ / グーグー',
      kana: 'グールールー',
      emoji: '🥣',
      funFact: 'お腹がペコペコで「グー」と鳴る音や、水がゴボゴボ沸く音、猫が喉をゴロゴロ鳴らす音！',
      tipJa: '【発音のコツ】口を丸くすぼめて「グールールー」と軽やかにリズミカルに発音しよう！',
      exampleSentence: '肚子咕噜噜叫了。(Dùzi gūlūlū jiào le. - お腹がグーグー鳴っちゃった。)'
    },
    {
      id: 'w_panghuhu',
      categoryId: 'fun_words',
      character: '胖乎乎',
      pinyin: 'pàng hū hū',
      tone: 4,
      meaning: 'ぷくぷく・まるまる（可愛い）',
      kana: 'パンフー フー',
      emoji: '🐼',
      funFact: '中国では太っていることだけでなく、赤ちゃんやパンダがふっくらして可愛い時に大絶賛で使う言葉！',
      tipJa: '【発音のコツ】「pàng」をポンと弾ませて、あとは優しく「フー、フー」と続けよう！',
      exampleSentence: '大熊猫胖乎乎的真可爱！(Dàxióngmāo pànghūhū de zhēn kě\'ài! - パンダちゃん丸々してて超かわいい！)'
    },
    {
      id: 'w_bingqilin',
      categoryId: 'fun_words',
      character: '冰淇淋',
      pinyin: 'bīng qí lín',
      tone: 1,
      meaning: 'アイスクリーム',
      kana: 'ビンチーリン',
      emoji: '🍦',
      funFact: '英語の「Ice Cream」の音を漢字に当てはめた言葉！響きがとってもリズミカルでおいしそう！',
      tipJa: '【発音のコツ】「bīng (1声)」高く「qí (2声)」上げて「lín (2声)」上げる！ジェットコースターのリズム！',
      exampleSentence: '我想吃草莓冰淇淋！(Wǒ xiǎng chī cǎoméi bīngqílín! - イチゴのアイスが食べたいな！)'
    },
    {
      id: 'w_xiaolongbao',
      categoryId: 'fun_words',
      character: '小笼包',
      pinyin: 'xiǎo lóng bāo',
      tone: 3,
      meaning: '小籠包（ショーロンポー）',
      kana: 'シャオロンパオ',
      emoji: '🥟',
      funFact: '熱々スープがジュワ〜ッ！中国の点心の王様！',
      tipJa: '【発音のコツ】「xiǎo（低く沈む）」＋「lóng（上に上がる）」＋「bāo（高く平ら）」。3つの声調が勢揃い！',
      exampleSentence: '小笼包汤汁好多！(Xiǎolóngbāo tāngzhī hǎo duō! - 小籠包のスープがいっぱい！)'
    },

    // 7. 早口言葉 (早口チャレンジ)
    {
      id: 'tw_sishi',
      categoryId: 'twisters',
      character: '四是四，十是十，十四是十四，四十是四十。',
      pinyin: 'sì shì sì, shí shì shí, shísì shì shísì, sìshí shì sìshí.',
      tone: 0,
      meaning: '4は4、10は10、14は14、40は40。',
      kana: 'スー・シー・スー、シー・シー・シー…',
      emoji: '🔢',
      funFact: '中国で一番有名な早口言葉！「s（平らな舌）」と「sh（丸めた舌）」が交互に出てきて舌が大忙し！',
      tipJa: '【発音のコツ】「四 (sì)」はニコッと笑って平らな舌！「十 (shí)」は舌を丸めて上に上げよう！慌てずにリズム良く！',
      exampleSentence: '挑战一下：四是四十是十！(Tiǎozhàn yíxià: sì shì sì shí shì shí!)'
    },
    {
      id: 'tw_putao',
      categoryId: 'twisters',
      character: '吃葡萄不吐葡萄皮，不吃葡萄倒吐葡萄皮。',
      pinyin: 'chī pútáo bù tǔ pútáo pí, bù chī pútáo dào tǔ pútáo pí.',
      tone: 0,
      meaning: 'ぶどうを食べる時はぶどうの皮を吐き出さず、ぶどうを食べない時はかえってぶどうの皮を吐き出す。',
      kana: 'チー・プータオ・ブー・トゥー…',
      emoji: '🍇',
      funFact: 'テンポよく「p」の破裂音（息を強く弾ませる）を連発する超楽しい早口言葉！',
      tipJa: '【発音のコツ】「pú」「tǔ」「pí」の「p」と「t」は、口の前でティッシュが揺れるくらい息を勢いよくプッ！と弾ませて！',
      exampleSentence: '葡萄真甜！(Pútáo zhēn tián! - ぶどう甘いね！)'
    },
    {
      id: 'tw_babaibing',
      categoryId: 'twisters',
      character: '八百标兵奔北坡，炮兵并排北边跑。',
      pinyin: 'bābǎi biāobīng bēn běi pō, pàobīng bìngpái běibiān pǎo.',
      tone: 0,
      meaning: '800人の兵隊さんが北の丘へ走り、砲兵さんが並んで北へ走る。',
      kana: 'バーバイ・ビャオビン・ベン・ベイポー…',
      emoji: '🥁',
      funFact: '「b」と「p」の音がいっぱい！唇の筋トレになるスーパーステージ！',
      tipJa: '【発音のコツ】唇をしっかり閉じてから弾く音（b / p）の連続！太鼓を叩くようなリズムで挑戦しよう！',
      exampleSentence: '奔北坡！(Bēn běi pō!)'
    }
  ],

  // ガチャのシール一覧（12種類）
  stickers: [
    {
      id: 'st_panda_kungfu',
      name: 'カンフー小パンダ',
      cnName: '功夫小熊猫',
      rarity: 'SSR',
      icon: '🐼',
      bgGradient: 'linear-gradient(135deg, #FFE259 0%, #FFA751 100%)',
      quote: '「アチョー！発音練習、毎日頑張ってるね！」',
      desc: '竹林で発音の修行を積んだ無敵のパンダちゃん。'
    },
    {
      id: 'st_gold_dragon',
      name: 'ラッキー小金龍',
      cnName: '祥云小金龙',
      rarity: 'SSR',
      icon: '🐉',
      bgGradient: 'linear-gradient(135deg, #F37335 0%, #FDC830 100%)',
      quote: '「キミの発音、天まで届いたぞ！」',
      desc: 'おめでたい雲に乗って現れる金色の赤ちゃんドラゴン。'
    },
    {
      id: 'st_dumpling_hero',
      name: 'ニコニコ小籠包',
      cnName: '快乐小笼包',
      rarity: 'SR',
      icon: '🥟',
      bgGradient: 'linear-gradient(135deg, #FF9A8B 0%, #FF6A88 100%)',
      quote: '「スープがジュワッ！美味しい発音できたかな？」',
      desc: 'せいろの中から飛び出してきた元気な小籠包。'
    },
    {
      id: 'st_bubble_tea',
      name: 'もちもちタピオカティー',
      cnName: '珍珠波霸奶茶',
      rarity: 'SR',
      icon: '🧋',
      bgGradient: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
      quote: '「ストローでモチモチ！中国語の発音もモチモチ弾むよ！」',
      desc: '黒糖シロップがたっぷり入った大人気ドリンク。'
    },
    {
      id: 'st_little_tiger',
      name: 'ピョンピョン福トラ',
      cnName: '萌萌跳跳虎',
      rarity: 'SR',
      icon: '🐯',
      bgGradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
      quote: '「ガオ〜！そり舌音もバッチリ攻略だ！」',
      desc: '中国のお祭りで幸運を運んでくれる可愛いトラの子。'
    },
    {
      id: 'st_lantern',
      name: 'ピカピカ赤ちょうちん',
      cnName: '古风红灯笼',
      rarity: 'R',
      icon: '🏮',
      bgGradient: 'linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%)',
      quote: '「夜空をピカッと照らすよ！合格おめでとう！」',
      desc: '旧正月のお祝いに飾る縁起の良いちょうちん。'
    },
    {
      id: 'st_lion_dance',
      name: 'お祭りライオン',
      cnName: '舞狮小福狮',
      rarity: 'SR',
      icon: '🦁',
      bgGradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      quote: '「シャンシャン♪ 元気な太鼓の音に合わせて声を出そう！」',
      desc: '獅子舞（ししまい）が大得意なちびっ子ライオン。'
    },
    {
      id: 'st_magic_tea',
      name: 'ふわふわ仙人茶器',
      cnName: '仙气盖碗茶',
      rarity: 'R',
      icon: '🍵',
      bgGradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      quote: '「発音で喉が疲れたら、香り高いお茶で一休みじゃ。」',
      desc: 'お茶のいい香りと湯気につつまれる伝説のティーカップ。'
    },
    {
      id: 'st_bamboo_spirit',
      name: 'すくすく緑の竹',
      cnName: '绿竹小精灵',
      rarity: 'R',
      icon: '🎋',
      bgGradient: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)',
      quote: '「竹のようにぐんぐん中国語が上手になってるね！」',
      desc: 'まっすぐ天に向かって伸びる竹の妖精。'
    },
    {
      id: 'st_rocket',
      name: 'ピンインロケット号',
      cnName: '拼音宇宙火箭',
      rarity: 'SSR',
      icon: '🚀',
      bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      quote: '「発音マスター星に向けて、カウントダウン発進！」',
      desc: 'ピンインのエネルギーで宇宙を旅するハイテクロケット。'
    },
    {
      id: 'st_bingtang_hulu',
      name: '甘〜いサンザシ飴',
      cnName: '冰糖葫芦',
      rarity: 'R',
      icon: '🍡',
      bgGradient: 'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)',
      quote: '「カリッ！パリッ！甘酸っぱくて元気100倍！」',
      desc: '中国の屋台で大人気！キラキラ飴でコーティングされた串団子風スイーツ。'
    },
    {
      id: 'st_master_crown',
      name: '発音大魔導士の冠',
      cnName: '发音大魔导士皇冠',
      rarity: 'UR',
      icon: '👑',
      bgGradient: 'linear-gradient(135deg, #b19fff 0%, #ff61d2 100%)',
      quote: '「見事じゃ！そなたは天下無双の中国語発音マスター！」',
      desc: 'すべての試練を乗り越えた者だけに授けられる伝説の王冠。'
    }
  ],

  // メダル・バッジ一覧
  medals: [
    {
      id: 'm_first_voice',
      title: '第一歩の勇気',
      cnTitle: '发音小勇士',
      desc: '初めて発音を練習したよ！',
      icon: '🌱',
      condition: '1回練習する'
    },
    {
      id: 'm_star_10',
      title: '星あつめ名人',
      cnTitle: '星星收藏家',
      desc: '星を累計10個集めたよ！',
      icon: '⭐',
      condition: '星10個獲得'
    },
    {
      id: 'm_retroflex',
      title: 'そり舌マスター',
      cnTitle: '卷舌音大侠',
      desc: 'そり舌音の単語を3つ以上練習したよ！',
      icon: '👅',
      condition: 'そり舌音3回練習'
    },
    {
      id: 'm_umlaut',
      title: 'きんぎょブクブク賞',
      cnTitle: '小金鱼泡泡奖',
      desc: '難しい「ü」の音をマスターしたよ！',
      icon: '🐠',
      condition: 'üの音を練習'
    },
    {
      id: 'm_gashapon_first',
      title: 'ガチャ初挑戦！',
      cnTitle: '扭蛋探险家',
      desc: '初めてガチャを回したよ！',
      icon: '🎰',
      condition: 'ガチャ1回'
    },
    {
      id: 'm_twister',
      title: '早口ことばチャンプ',
      cnTitle: '绕口令大王',
      desc: '早口言葉に挑戦したよ！',
      icon: '⚡',
      condition: '早口言葉を練習'
    }
  ],

  // パンダ先生の応援メッセージ
  mascotMessages: {
    welcome: [
      'ニーハオ！いっしょに楽しく中国語の発音であそぼう！🐼',
      '今日はどの言葉に挑戦する？星を集めてガチャを回そう！✨',
      '舌をクルッと丸めたり、お口をとがらせたり、魔法の音がいっぱい！'
    ],
    correct: [
      '太棒了！(Tài bàng le!) すごーい！発音バッチリ！🎉',
      '真厉害！(Zhēn lìhai!) キミ、才能あるね！星をゲット！⭐',
      '非常好！(Fēicháng hǎo!) ネイティブみたいなきれいな声！👏',
      '继续加油！(Jìxù jiāyóu!) この調子でどんどんいこう！🚀'
    ],
    tryAgain: [
      '惜しい！もう一回、パンダ先生の口の形を見てみてね！👂',
      'ゆっくりで大丈夫！「ゆっくりモード」で聞いてみよう！🐢',
      'リラックスして！深呼吸してからもう一度チャレンジ！💪'
    ],
    gashaponReady: [
      '星がたまったよ！ガチャガチャを回しに行こう！🎰',
      'カプセルの中身は何かな？新しいシールが出るかも！🎁'
    ]
  }
};
