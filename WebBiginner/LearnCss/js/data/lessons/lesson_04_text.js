/* ── Lesson 04: テキスト装飾 ── */
const LESSON_04 = {
  id: 'text', label: 'テキスト', icon: '✍️',
  slides: [
    {
      title: 'text-align で文字を揃える',
      html: `
          <p><strong>text-align</strong> はテキストの水平方向の配置を決める。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">h1</span> <span style="color:#cdd6f4;">{</span> <span style="color:#fab387;">text-align</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">center</span><span style="color:#cdd6f4;">; }</span>
<span style="color:#f9a8d4;">p</span>  <span style="color:#cdd6f4;">{</span> <span style="color:#fab387;">text-align</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">left</span><span style="color:#cdd6f4;">; }</span>
<span style="color:#f9a8d4;">.r</span> <span style="color:#cdd6f4;">{</span> <span style="color:#fab387;">text-align</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">right</span><span style="color:#cdd6f4;">; }</span>
          </div>
          <div class="ls-preview-box" style="font-size:0.88rem;">
            <div style="text-align:left;   padding:4px 0;border-bottom:1px solid #eee;">← left（デフォルト）</div>
            <div style="text-align:center; padding:4px 0;border-bottom:1px solid #eee;">center（中央揃え）</div>
            <div style="text-align:right;  padding:4px 0;">right →（右揃え）</div>
          </div>
          <div class="ls-note">💡 見出しは center、本文は left が読みやすいことが多い！</div>`
    },
    {
      title: 'text-decoration でリンクの下線を消す',
      html: `
          <p><strong>text-decoration</strong> は下線などのテキスト装飾を制御する。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">a</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">text-decoration</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">none</span><span style="color:#cdd6f4;">;</span>  <span style="color:#6c7086;">/* 下線を消す */</span>
<span style="color:#cdd6f4;">}</span>

<span style="color:#f9a8d4;">.underline</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">text-decoration</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">underline</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-demo" style="font-size:0.9rem;">
            <div style="margin-bottom:6px;"><a href="#" style="text-decoration:underline;color:#1d4ed8;">デフォルトのリンク（下線あり）</a></div>
            <div style="margin-bottom:6px;"><a href="#" style="text-decoration:none;color:#be185d;">text-decoration: none（下線なし）</a></div>
            <div><span style="text-decoration:line-through;color:#555;">line-through（打ち消し線）</span></div>
          </div>`
    },
    {
      title: 'line-height と letter-spacing',
      html: `
          <p>行間・文字間隔を調整して読みやすさを高めよう。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">p</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">line-height</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">1.8</span><span style="color:#cdd6f4;">;</span>      <span style="color:#6c7086;">/* 行間 = 文字サイズ × 1.8 */</span>
  <span style="color:#fab387;">letter-spacing</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">0.05em</span><span style="color:#cdd6f4;">;</span>  <span style="color:#6c7086;">/* 文字間隔 */</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#fce7f3;">
              <strong style="color:#be185d;">line-height: 1</strong>
              <p style="line-height:1;font-size:0.8rem;margin-top:4px;">これはサンプルテキストです。行間が詰まって読みにくい。</p>
            </div>
            <div class="ls-col" style="background:#dcfce7;">
              <strong style="color:#15803d;">line-height: 1.8</strong>
              <p style="line-height:1.8;font-size:0.8rem;margin-top:4px;">これはサンプルテキストです。行間が広くて読みやすい！</p>
            </div>
          </div>
          <div class="ls-note">✅ 本文の line-height は 1.6〜1.8 が読みやすいと言われている！</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 読みやすい文章スタイルを作ろう',
    taskDesc: 'h1 を中央揃え、a リンクの下線を消し、p の行間を設定しよう！',
    useTags: ['text-align', 'text-decoration', 'line-height'],
    requirements: [
      { selector: 'h1', property: 'text-align',      value: 'center',  pts: 30 },
      { selector: 'a',  property: 'text-decoration', value: 'none',    pts: 30 },
      { selector: 'p',  property: 'line-height',                        pts: 25 },
      { selector: 'p',  property: 'color',                              pts: 15 },
    ],
    hint: 'h1 { text-align: center; }\na { text-decoration: none; color: #be185d; }\np { line-height: 1.8; color: #555; }\nのように書こう！',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <style>
    /* h1 を中央揃えにしよう */
    h1 {

    }

    /* a リンクの下線を消し、色を設定しよう */
    a {

    }

    /* p の行間と色を設定しよう */
    p {

    }
  </style>
</head>
<body>
  <h1>テキストスタイルの練習</h1>
  <p>CSSでテキストを読みやすく整えよう。行間（line-height）を設定すると、長い文章でも読みやすくなるよ。</p>
  <p><a href="#">クリックしてね</a> — リンクの下線を消してみよう！</p>
</body>
</html>`
  }
};
