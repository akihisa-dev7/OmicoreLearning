/* ── Lesson 05: Flexbox ── */
const LESSON_05 = {
  id: 'flexbox', label: 'Flexbox', icon: '📐',
  slides: [
    {
      title: 'Flexbox とは？',
      html: `
          <p><strong>display: flex</strong> を指定すると、子要素を横並びにしたり、簡単に整列できる！</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#fee2e2;">
              <strong style="color:#dc2626;">❌ flex なし</strong>
              <div style="margin-top:8px;">
                <div style="background:#fca5a5;padding:6px 10px;border-radius:4px;margin-bottom:4px;font-size:0.8rem;">ボックス 1</div>
                <div style="background:#fca5a5;padding:6px 10px;border-radius:4px;margin-bottom:4px;font-size:0.8rem;">ボックス 2</div>
                <div style="background:#fca5a5;padding:6px 10px;border-radius:4px;font-size:0.8rem;">ボックス 3</div>
              </div>
            </div>
            <div class="ls-col" style="background:#dcfce7;">
              <strong style="color:#15803d;">✅ display: flex</strong>
              <div style="display:flex;gap:4px;margin-top:8px;">
                <div style="background:#86efac;padding:6px 10px;border-radius:4px;font-size:0.8rem;">1</div>
                <div style="background:#86efac;padding:6px 10px;border-radius:4px;font-size:0.8rem;">2</div>
                <div style="background:#86efac;padding:6px 10px;border-radius:4px;font-size:0.8rem;">3</div>
              </div>
            </div>
          </div>
          <div class="ls-code" style="margin-top:12px;">
<span style="color:#f9a8d4;">.container</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">display</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">flex</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-note">💡 .container に flex を指定するだけで、中の子要素が横並びになる！</div>`
    },
    {
      title: 'justify-content と align-items',
      html: `
          <p>子要素の並びを細かく調整できる 2 大プロパティ。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;">
              <strong style="color:#7c3aed;">justify-content</strong>：<strong>横方向</strong>（主軸）の揃え方<br>
              <small style="color:#777;">flex-start / center / flex-end / space-between / space-around</small>
            </div>
            <div class="ls-list-item" style="border-left:4px solid #be185d;">
              <strong style="color:#be185d;">align-items</strong>：<strong>縦方向</strong>（交差軸）の揃え方<br>
              <small style="color:#777;">flex-start / center / flex-end / stretch</small>
            </div>
          </div>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:6px;">
            <div style="background:#f3f4f6;padding:6px;border-radius:6px;">
              <div style="font-size:0.72rem;color:#888;margin-bottom:3px;">justify-content: space-between</div>
              <div style="display:flex;justify-content:space-between;background:white;padding:4px;border-radius:4px;">
                <div style="background:#f9a8d4;padding:4px 8px;border-radius:3px;font-size:0.78rem;">A</div>
                <div style="background:#f9a8d4;padding:4px 8px;border-radius:3px;font-size:0.78rem;">B</div>
                <div style="background:#f9a8d4;padding:4px 8px;border-radius:3px;font-size:0.78rem;">C</div>
              </div>
            </div>
            <div style="background:#f3f4f6;padding:6px;border-radius:6px;">
              <div style="font-size:0.72rem;color:#888;margin-bottom:3px;">justify-content: center</div>
              <div style="display:flex;justify-content:center;gap:6px;background:white;padding:4px;border-radius:4px;">
                <div style="background:#a6e3a1;padding:4px 8px;border-radius:3px;font-size:0.78rem;">A</div>
                <div style="background:#a6e3a1;padding:4px 8px;border-radius:3px;font-size:0.78rem;">B</div>
                <div style="background:#a6e3a1;padding:4px 8px;border-radius:3px;font-size:0.78rem;">C</div>
              </div>
            </div>
          </div>`
    },
    {
      title: 'gap と flex-direction',
      html: `
          <p>子要素間のスペースや並ぶ向きも設定できる。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">.container</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">display</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">flex</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">gap</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">16px</span><span style="color:#cdd6f4;">;</span>            <span style="color:#6c7086;">/* 子要素間のスペース */</span>
  <span style="color:#fab387;">flex-direction</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">row</span><span style="color:#cdd6f4;">;</span>   <span style="color:#6c7086;">/* row=横 / column=縦 */</span>
  <span style="color:#fab387;">flex-wrap</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">wrap</span><span style="color:#cdd6f4;">;</span>        <span style="color:#6c7086;">/* 折り返し可にする */</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-note">✅ display: flex + justify-content: center + align-items: center でコンテンツを完全中央揃えできる！よく使う組み合わせだよ。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 Flexbox でナビゲーションを作ろう',
    taskDesc: '.nav に Flexbox を使ってメニューを横並び・中央揃えにしよう！',
    useTags: ['display: flex', 'justify-content', 'align-items', 'gap'],
    requirements: [
      { selector: '.nav',     property: 'display',         value: 'flex',    pts: 30 },
      { selector: '.nav',     property: 'justify-content',                   pts: 25 },
      { selector: '.nav',     property: 'gap',                                pts: 20 },
      { selector: '.nav',     property: 'align-items',                        pts: 25 },
    ],
    hint: '.nav {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 20px;\n}\nのように書こう！',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <style>
    body { margin: 0; font-family: sans-serif; }

    /* .nav に Flexbox を設定しよう */
    .nav {
      background: #1e1e2e;
      padding: 16px;
      /* display: flex を設定しよう */

      /* justify-content を設定しよう（例: center, space-between） */

      /* align-items を設定しよう */

      /* gap を設定しよう（例: 20px） */
    }

    .nav a {
      color: white;
      text-decoration: none;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <nav class="nav">
    <a href="#">ホーム</a>
    <a href="#">プロフィール</a>
    <a href="#">作品</a>
    <a href="#">お問い合わせ</a>
  </nav>
  <main style="padding: 20px;">
    <h1>Flexbox ナビゲーション</h1>
    <p>上のナビゲーションを Flexbox で横並びにしよう！</p>
  </main>
</body>
</html>`
  }
};
