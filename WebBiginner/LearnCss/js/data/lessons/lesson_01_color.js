/* ── Lesson 01: 色・フォント ── */
const LESSON_01 = {
  id: 'color', label: '色・文字', icon: '🌈',
  slides: [
    {
      title: 'color プロパティ',
      html: `
          <p><strong>color</strong> プロパティはテキストの色を変える。値の指定方法は複数あるよ！</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#fce7f3;">
              <strong style="color:#be185d;">色の名前で指定</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.8rem;">
<span style="color:#f9a8d4;">p</span> { <span style="color:#fab387;">color</span>: <span style="color:#a6e3a1;">red</span>; }
<span style="color:#f9a8d4;">h1</span> { <span style="color:#fab387;">color</span>: <span style="color:#a6e3a1;">blue</span>; }
<span style="color:#f9a8d4;">span</span> { <span style="color:#fab387;">color</span>: <span style="color:#a6e3a1;">tomato</span>; }</div>
            </div>
            <div class="ls-col" style="background:#dbeafe;">
              <strong style="color:#1d4ed8;">Hex カラーで指定</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.8rem;">
<span style="color:#f9a8d4;">p</span> { <span style="color:#fab387;">color</span>: <span style="color:#a6e3a1;">#ff0000</span>; }
<span style="color:#f9a8d4;">h1</span> { <span style="color:#fab387;">color</span>: <span style="color:#a6e3a1;">#1d4ed8</span>; }
<span style="color:#f9a8d4;">span</span> { <span style="color:#fab387;">color</span>: <span style="color:#a6e3a1;">#333</span>; }</div>
            </div>
          </div>
          <div class="ls-demo">
            <span style="color:red;font-weight:700;margin-right:12px;">red</span>
            <span style="color:blue;font-weight:700;margin-right:12px;">blue</span>
            <span style="color:tomato;font-weight:700;margin-right:12px;">tomato</span>
            <span style="color:#7c3aed;font-weight:700;margin-right:12px;">#7c3aed</span>
            <span style="color:#15803d;font-weight:700;">#15803d</span>
          </div>
          <div class="ls-note">💡 色の名前は 140 種類以上使えるよ！tomato, coral, steelblue なども可。</div>`
    },
    {
      title: '色の指定方法まとめ',
      html: `
          <p>CSS では色を 4 つの方法で指定できる。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #dc2626;">
              <strong style="color:#dc2626;">色名</strong>：<code style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">red</code>, <code style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">blue</code>, <code style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">tomato</code>, <code style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">coral</code>…<br>
              <small style="color:#777;">英語の色名がそのまま使える。直感的でわかりやすい。</small>
            </div>
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;">
              <strong style="color:#7c3aed;">Hex（16進数）</strong>：<code style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">#ff0000</code> / <code style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">#f00</code><br>
              <small style="color:#777;"># の後に R・G・B を 16 進数で書く。デザイナーが使う方法。</small>
            </div>
            <div class="ls-list-item" style="border-left:4px solid #1d4ed8;">
              <strong style="color:#1d4ed8;">rgb()</strong>：<code style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">rgb(255, 0, 0)</code><br>
              <small style="color:#777;">赤・緑・青を 0〜255 の数値で指定。</small>
            </div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;">
              <strong style="color:#15803d;">rgba()</strong>：<code style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">rgba(255, 0, 0, 0.5)</code><br>
              <small style="color:#777;">rgb に透明度（0〜1）を追加。半透明の色が作れる。</small>
            </div>
          </div>`
    },
    {
      title: 'font-size と font-weight',
      html: `
          <p>文字のサイズ・太さも CSS でコントロールできる。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">h1</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">font-size</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">32px</span><span style="color:#cdd6f4;">;</span>    <span style="color:#6c7086;">/* px で固定サイズ */</span>
  <span style="color:#fab387;">font-weight</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">bold</span><span style="color:#cdd6f4;">;</span>  <span style="color:#6c7086;">/* bold / 700 */</span>
<span style="color:#cdd6f4;">}</span>
<span style="color:#f9a8d4;">p</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">font-size</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">1.2rem</span><span style="color:#cdd6f4;">;</span>  <span style="color:#6c7086;">/* rem = ルートの文字サイズ基準 */</span>
  <span style="color:#fab387;">font-weight</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">normal</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-demo">
            <div style="font-size:2rem;font-weight:900;margin-bottom:4px;">font-size: 2rem, font-weight: 900</div>
            <div style="font-size:1rem;font-weight:400;">font-size: 1rem, font-weight: 400（通常）</div>
          </div>
          <div class="ls-note">✅ これで色・文字はOK！演習で実際に試してみよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 カラフルな自己紹介ページを作ろう',
    taskDesc: 'h1 と p にそれぞれ色・文字サイズを指定しよう！',
    useTags: ['color', 'font-size', 'font-weight'],
    requirements: [
      { selector: 'h1', property: 'color',       value: 'tomato', pts: 25 },
      { selector: 'h1', property: 'font-size',                     pts: 20 },
      { selector: 'p',  property: 'color',                         pts: 20 },
      { selector: 'p',  property: 'font-size',   value: '18px',    pts: 20 },
      { selector: 'p',  property: 'font-weight', value: 'bold',    pts: 15 },
    ],
    hint: 'h1 { color: tomato; font-size: 2rem; }\np { color: #555; font-size: 18px; font-weight: bold; }\nのように書こう！',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <style>
    /* h1 の色を tomato にしよう */
    h1 {

    }

    /* p の色・文字サイズ・太さを設定しよう */
    p {

    }
  </style>
</head>
<body>
  <h1>こんにちは！</h1>
  <p>CSSで文字のスタイルを変えてみよう。</p>
  <p>フォントサイズを18px、太字にしよう！</p>
</body>
</html>`
  }
};
