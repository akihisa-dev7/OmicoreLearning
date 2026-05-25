/* ── Lesson 06: クラス・ID セレクター ── */
const LESSON_06 = {
  id: 'classid', label: 'クラス/ID', icon: '🏷️',
  slides: [
    {
      title: 'クラスセレクター（.className）',
      html: `
          <p>HTML の <code style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">class</code> 属性に対して CSS でスタイルを当てる。<strong>複数の要素</strong>に同じスタイルを使い回せる！</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#1e1e2e;color:#cdd6f4;font-family:monospace;font-size:0.8rem;border-radius:8px;">
              <div style="color:#6c7086;font-size:0.72rem;margin-bottom:4px;">HTML</div>
              <div><span style="color:#a6e3a1;">&lt;p</span> <span style="color:#fab387;">class</span>="<span style="color:#f9a8d4;">highlight</span>"<span style="color:#a6e3a1;">&gt;</span></div>
              <div>&nbsp;&nbsp;重要テキスト</div>
              <div><span style="color:#a6e3a1;">&lt;/p&gt;</span></div>
            </div>
            <div class="ls-col" style="background:#1e1e2e;color:#cdd6f4;font-family:monospace;font-size:0.8rem;border-radius:8px;">
              <div style="color:#6c7086;font-size:0.72rem;margin-bottom:4px;">CSS</div>
              <div><span style="color:#f9a8d4;">.highlight</span> {</div>
              <div>&nbsp;&nbsp;<span style="color:#fab387;">background</span>: <span style="color:#a6e3a1;">yellow</span>;</div>
              <div>&nbsp;&nbsp;<span style="color:#fab387;">font-weight</span>: <span style="color:#a6e3a1;">bold</span>;</div>
              <div>}</div>
            </div>
          </div>
          <div class="ls-demo" style="margin-top:8px;">
            <p style="margin-bottom:4px;font-size:0.9rem;">通常のテキスト</p>
            <p style="background:yellow;font-weight:bold;padding:4px 8px;border-radius:4px;margin-bottom:4px;font-size:0.9rem;">.highlight クラス適用</p>
            <p style="background:yellow;font-weight:bold;padding:4px 8px;border-radius:4px;font-size:0.9rem;">同じクラスを複数に使える！</p>
          </div>
          <div class="ls-note">💡 クラス名は自由に決められる。わかりやすい名前をつけよう！</div>`
    },
    {
      title: 'ID セレクター（#idName）',
      html: `
          <p><code style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">id</code> 属性は <strong>ページ内で1つだけ</strong>使うもの。CSS では <code style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">#id名</code> で指定する。</p>
          <div class="ls-code">
<span style="color:#6c7086;">/* HTML */</span>
<span style="color:#a6e3a1;">&lt;h1</span> <span style="color:#fab387;">id</span>="<span style="color:#f9e2af;">page-title</span>"<span style="color:#a6e3a1;">&gt;</span>タイトル<span style="color:#a6e3a1;">&lt;/h1&gt;</span>

<span style="color:#6c7086;">/* CSS */</span>
<span style="color:#f9e2af;">#page-title</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">color</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">#be185d</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">font-size</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">2.5rem</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#fce7f3;">
              <strong style="color:#be185d;">クラス（.）</strong><br>
              <small>複数の要素に使い回せる</small>
            </div>
            <div class="ls-col" style="background:#fef3c7;">
              <strong style="color:#b45309;">ID（#）</strong><br>
              <small>ページ内に1つだけ。優先度が高い</small>
            </div>
          </div>`
    },
    {
      title: '複合セレクター',
      html: `
          <p>セレクターを組み合わせて、より細かく対象を指定できる。</p>
          <div class="ls-code">
<span style="color:#6c7086;">/* .card の中の p だけに適用 */</span>
<span style="color:#f9a8d4;">.card p</span> <span style="color:#cdd6f4;">{</span> <span style="color:#fab387;">color</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">#555</span><span style="color:#cdd6f4;">; }</span>

<span style="color:#6c7086;">/* p タグ かつ .note クラスの要素 */</span>
<span style="color:#f9a8d4;">p.note</span> <span style="color:#cdd6f4;">{</span> <span style="color:#fab387;">background</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">#fef9c3</span><span style="color:#cdd6f4;">; }</span>

<span style="color:#6c7086;">/* 複数のセレクターに同じスタイル */</span>
<span style="color:#f9a8d4;">h1, h2, h3</span> <span style="color:#cdd6f4;">{</span> <span style="color:#fab387;">font-weight</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">bold</span><span style="color:#cdd6f4;">; }</span>
          </div>
          <div class="ls-note">✅ クラスとID使い分けのポイント：<strong>使い回す → クラス</strong>、<strong>ページ内で1つ → ID</strong>！</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 クラスと ID でスタイルを当てよう',
    taskDesc: '.highlight に背景色、#title に色・サイズを設定しよう！',
    useTags: ['.highlight', '#title', 'background-color', 'color'],
    requirements: [
      { selector: '.highlight', property: 'background-color', pts: 30 },
      { selector: '.highlight', property: 'font-weight',      pts: 20 },
      { selector: '#title',     property: 'color',             pts: 25 },
      { selector: '#title',     property: 'font-size',         pts: 25 },
    ],
    hint: '.highlight {\n  background-color: yellow;\n  font-weight: bold;\n}\n#title {\n  color: #be185d;\n  font-size: 2rem;\n}\nのように書こう！',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <style>
    /* .highlight に背景色と太字を設定しよう */
    .highlight {

    }

    /* #title に色とフォントサイズを設定しよう */
    #title {

    }
  </style>
</head>
<body>
  <h1 id="title">クラスとID の練習</h1>
  <p>通常のテキストはスタイルなし。</p>
  <p class="highlight">このテキストは .highlight クラスが付いている！</p>
  <p>また通常のテキスト。</p>
  <p class="highlight">こちらも .highlight クラス — 同じスタイルが適用されるよ！</p>
</body>
</html>`
  }
};
