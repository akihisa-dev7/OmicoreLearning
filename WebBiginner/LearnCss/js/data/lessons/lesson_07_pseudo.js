/* ── Lesson 07: 擬似クラス ── */
const LESSON_07 = {
  id: 'pseudo', label: '擬似クラス', icon: '✨',
  slides: [
    {
      title: ':hover でマウスオーバー時を変える',
      html: `
          <p><strong>:hover</strong> 擬似クラスは、マウスが乗ったときだけ適用されるスタイル。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">a</span><span style="color:#fab387;">:hover</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">color</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">red</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">text-decoration</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">underline</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>

<span style="color:#f9a8d4;">.btn</span><span style="color:#fab387;">:hover</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">background-color</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">#f5576c</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">transform</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">translateY(-2px)</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-note">💡 hover はユーザーに「クリックできる」と伝える大事なUI！ボタンやリンクに使おう。</div>
          <div class="ls-warn">⚠️ transition プロパティと組み合わせると、スムーズなアニメーションになる。</div>`
    },
    {
      title: ':nth-child と :first-child',
      html: `
          <p>要素の順番を使って特定の子要素を選択できる。</p>
          <div class="ls-code">
<span style="color:#6c7086;">/* 最初の li だけ */</span>
<span style="color:#f9a8d4;">li</span><span style="color:#fab387;">:first-child</span> <span style="color:#cdd6f4;">{</span> <span style="color:#fab387;">color</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">red</span><span style="color:#cdd6f4;">; }</span>

<span style="color:#6c7086;">/* 最後の li だけ */</span>
<span style="color:#f9a8d4;">li</span><span style="color:#fab387;">:last-child</span>  <span style="color:#cdd6f4;">{</span> <span style="color:#fab387;">color</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">blue</span><span style="color:#cdd6f4;">; }</span>

<span style="color:#6c7086;">/* 偶数番目の li に背景色 */</span>
<span style="color:#f9a8d4;">li</span><span style="color:#fab387;">:nth-child(even)</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">background</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">#fce7f3</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-preview-box" style="padding:8px;">
            <ol style="padding-left:20px;font-size:0.85rem;">
              <li style="color:red;padding:2px 0;">1番目（:first-child → 赤）</li>
              <li style="background:#fce7f3;padding:2px 4px;border-radius:3px;">2番目（偶数 → ピンク背景）</li>
              <li style="padding:2px 0;">3番目</li>
              <li style="background:#fce7f3;padding:2px 4px;border-radius:3px;">4番目（偶数 → ピンク背景）</li>
              <li style="color:blue;padding:2px 0;">5番目（:last-child → 青）</li>
            </ol>
          </div>`
    },
    {
      title: 'transition でアニメーション',
      html: `
          <p>hover と <strong>transition</strong> を組み合わせると、スムーズな変化が作れる。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">.btn</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">background</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">#f093fb</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">transition</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">all 0.3s ease</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#6c7086;">/*          変化対象 時間 イージング */</span>
<span style="color:#cdd6f4;">}</span>

<span style="color:#f9a8d4;">.btn</span><span style="color:#fab387;">:hover</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">background</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">#f5576c</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">transform</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">scale(1.05)</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-note">✅ transition は通常のスタイルに書く。hover 側は変化後の状態だけ書けばOK！</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 ホバーエフェクトのあるボタンを作ろう',
    taskDesc: '.btn に通常スタイルを、.btn:hover にホバー時のスタイルを設定しよう！',
    useTags: ['.btn:hover', 'background-color', 'transition', 'transform'],
    requirements: [
      { selector: '.btn',       property: 'background-color', pts: 20 },
      { selector: '.btn',       property: 'transition',        pts: 25 },
      { selector: '.btn:hover', property: 'background-color', pts: 30 },
      { selector: '.btn:hover', property: 'transform',         pts: 25 },
    ],
    hint: '.btn {\n  background-color: #f093fb;\n  color: white;\n  transition: all 0.3s ease;\n}\n.btn:hover {\n  background-color: #f5576c;\n  transform: translateY(-3px);\n}\nのように書こう！',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <style>
    body { display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }

    /* .btn の通常スタイル */
    .btn {
      padding: 14px 32px;
      border: none;
      border-radius: 30px;
      font-size: 1rem;
      font-weight: bold;
      cursor: pointer;
      /* background-color を設定しよう */

      /* transition を設定しよう（例: all 0.3s ease） */
    }

    /* .btn:hover のスタイル（マウスを乗せた時） */
    .btn:hover {
      /* background-color を変えよう */

      /* transform でちょっと動かそう（例: translateY(-3px)） */
    }
  </style>
</head>
<body>
  <button class="btn">マウスを乗せてね！</button>
</body>
</html>`
  }
};
