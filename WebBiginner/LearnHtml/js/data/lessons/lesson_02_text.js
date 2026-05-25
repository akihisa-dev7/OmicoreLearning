/* ── Lesson 02: 段落・テキスト ── */
const LESSON_02 = {
  id: 'text', label: '段落', icon: '📝',
  slides: [
    {
      title: 'p タグ = 段落のかたまり',
      html: `
          <p>p タグは文章の「段落」を作るタグ。段落ごとに自動で余白が入る。</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#fee2e2;">
              <strong style="color:#dc2626;">❌ p なし</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.8rem;">こんにちは
今日はいい天気</div>
              <p style="font-size:0.8rem;margin-top:6px;color:#555;">→ 改行が無視されてつながる</p>
            </div>
            <div class="ls-col" style="background:#dcfce7;">
              <strong style="color:#15803d;">✅ p あり</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.8rem;"><span style="color:#89b4fa;">&lt;p&gt;</span>こんにちは<span style="color:#89b4fa;">&lt;/p&gt;</span>
<span style="color:#89b4fa;">&lt;p&gt;</span>今日はいい天気<span style="color:#89b4fa;">&lt;/p&gt;</span></div>
              <p style="font-size:0.8rem;margin-top:6px;color:#555;">→ 段落ごとに余白が入る</p>
            </div>
          </div>
          <div class="ls-note">💡 HTMLは改行やスペースをそのまま表示しない。p タグで区切ろう！</div>`
    },
    {
      title: 'strong と em で強調する',
      html: `
          <p>テキストの一部を強調するタグが 2 種類ある。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #dc2626;"><strong>&lt;strong&gt;</strong>：<strong>重要</strong>な言葉を太字にする</div>
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;"><strong>&lt;em&gt;</strong>：<em>強調</em>したい言葉を斜体にする</div>
          </div>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;p&gt;</span>HTMLは<span style="color:#fab387;">&lt;strong&gt;</span>とても重要<span style="color:#fab387;">&lt;/strong&gt;</span>な技術です。<span style="color:#89b4fa;">&lt;/p&gt;</span>
<span style="color:#89b4fa;">&lt;p&gt;</span><span style="color:#a6e3a1;">&lt;em&gt;</span>ぜひ<span style="color:#a6e3a1;">&lt;/em&gt;</span>試してみてね。<span style="color:#89b4fa;">&lt;/p&gt;</span>
          </div>
          <div class="ls-preview-box" style="font-size:0.95rem;">
            <p style="margin:0;">HTMLは<strong>とても重要</strong>な技術です。</p>
            <p style="margin:4px 0 0;"><em>ぜひ</em>試してみてね。</p>
          </div>`
    },
    {
      title: 'br タグ = 改行',
      html: `
          <p>br タグは文章の途中で改行したいときに使う。終了タグは不要。</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;p&gt;</span>
  1行目のテキスト。<span style="color:#fab387;">&lt;br&gt;</span>
  2行目のテキスト。
<span style="color:#89b4fa;">&lt;/p&gt;</span>
          </div>
          <div class="ls-preview-box" style="font-size:0.95rem;">
            1行目のテキスト。<br>2行目のテキスト。
          </div>
          <div class="ls-warn">⚠️ br の使いすぎ注意！段落を分けるなら p タグが正解。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 自己紹介文を p タグで書こう',
    taskDesc: '指定された文字と強調タグを使って自己紹介を書こう！',
    useTags: ['p', 'strong', 'em', 'br'],
    requirements: [
      { tag: 'p',      text: '名前は田中太郎です。',       pts: 30 },
      { tag: 'strong', text: '田中太郎',                   pts: 25 },
      { tag: 'em',     contains: 'プログラミング',         pts: 25 },
      { tag: 'p',      nth: 2,                             pts: 20 },
    ],
    hint: '1つ目の p の中に strong を入れてみよう。\n例: <p>名前は<strong>田中太郎</strong>です。</p>\n2つ目の p には趣味を <em>プログラミング</em> のように書こう。',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
</head>
<body>

  <!-- p に「名前は田中太郎です。」と書こう -->
  <!-- strong に「田中太郎」、em に「プログラミング」を入れよう -->
  <!-- p を2つ以上使おう -->

</body>
</html>`
  }
};
