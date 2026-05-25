/* ── Lesson 01: 見出し ── */
const LESSON_01 = {
  id: 'heading', label: '見出し', icon: '🔤',
  slides: [
    {
      title: 'h1〜h6：見出しタグって何？',
      html: `
          <p>ページの「見出し」を作るタグ。h1 が一番大きく、数字が増えるほど小さくなる。</p>
          <div class="ls-demo">
            <div style="font-size:1.7rem;font-weight:900;color:#7c3aed;margin-bottom:4px;">h1：大見出し</div>
            <div style="font-size:1.3rem;font-weight:800;color:#1d4ed8;margin-bottom:4px;">h2：中見出し</div>
            <div style="font-size:1.05rem;font-weight:700;color:#15803d;">h3：小見出し</div>
          </div>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;h1&gt;</span>大見出し<span style="color:#89b4fa;">&lt;/h1&gt;</span>
<span style="color:#89b4fa;">&lt;h2&gt;</span>中見出し<span style="color:#89b4fa;">&lt;/h2&gt;</span>
<span style="color:#89b4fa;">&lt;h3&gt;</span>小見出し<span style="color:#89b4fa;">&lt;/h3&gt;</span>
          </div>
          <div class="ls-note">💡 h は heading（見出し）の略だよ！</div>`
    },
    {
      title: '使い分けのルール',
      html: `
          <p>見出しには「重要度の順番」がある。新聞をイメージしよう！</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;"><strong style="color:#7c3aed;">h1</strong>：1ページに1つだけ。サイトやページ全体のタイトル</div>
            <div class="ls-list-item" style="border-left:4px solid #1d4ed8;"><strong style="color:#1d4ed8;">h2</strong>：大きなセクションの見出し</div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;"><strong style="color:#15803d;">h3〜h6</strong>：h2 の中の小見出し（深くなるほど細かい）</div>
          </div>
          <div class="ls-warn">⚠️ 数字を飛ばさない！h1 の次は必ず h2（h1 → h3 はNG）</div>`
    },
    {
      title: 'ブラウザでの実際の見え方',
      html: `
          <p>ブラウザはタグを見て自動的に大きさ・太さを決めてくれる。</p>
          <div class="ls-preview-box">
            <h1 style="margin:2px 0;font-size:1.6rem;">h1：ページタイトル</h1>
            <h2 style="margin:2px 0;font-size:1.25rem;">h2：セクション名</h2>
            <h3 style="margin:2px 0;font-size:1.05rem;">h3：小見出し</h3>
            <p style="margin:2px 0;font-size:0.85rem;color:#555;">p：普通のテキスト（比較）</p>
          </div>
          <div class="ls-note">✅ これで見出しタグの基本はOK！次は実際に書いてみよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 見出しタグで紹介ページを作ろう',
    taskDesc: '下のやることリストを全部クリアしよう！指定された文字をそのまま書いてね。',
    useTags: ['h1', 'h2', 'h3'],
    requirements: [
      { tag: 'h1', text: 'お気に入り紹介',  pts: 30 },
      { tag: 'h2', text: '食べ物',           pts: 25 },
      { tag: 'h3', text: 'ラーメン',         pts: 25 },
      { tag: 'h2', text: '趣味', nth: 2,     pts: 20 },
    ],
    hint: 'h1 はページ全体のタイトル（1つだけ）。\nh2 でカテゴリ名、h3 でアイテム名を書こう。\n2つ目の h2 を忘れずに！',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
</head>
<body>

  <!-- h1 に「お気に入り紹介」と書こう -->

  <!-- h2 に「食べ物」、その下に h3 で「ラーメン」と書こう -->

  <!-- 2つ目の h2 に「趣味」と書こう -->

</body>
</html>`
  }
};
