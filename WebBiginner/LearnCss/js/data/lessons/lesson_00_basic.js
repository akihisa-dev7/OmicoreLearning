/* ── Lesson 00: CSS 基本構文 ── */
const LESSON_00 = {
  id: 'basic', label: 'CSS基本', icon: '🎨',
  slides: [
    {
      title: 'セレクター・プロパティ・値',
      html: `
          <p>CSS は <strong>3 つの部品</strong> でひとつのルールが成り立っている。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">p</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">color</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">red</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">font-size</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">18px</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #be185d;"><strong style="color:#be185d;">セレクター（p）</strong>：どの要素にスタイルを当てるか</div>
            <div class="ls-list-item" style="border-left:4px solid #f97316;"><strong style="color:#f97316;">プロパティ（color）</strong>：何を変えるか</div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;"><strong style="color:#15803d;">値（red）</strong>：どんな値にするか</div>
          </div>
          <div class="ls-note">💡 プロパティと値の間は <strong>コロン（:）</strong>、各宣言の末尾は <strong>セミコロン（;）</strong> を忘れずに！</div>`
    },
    {
      title: '複数のプロパティを書く',
      html: `
          <p>ひとつのセレクターに複数のプロパティをまとめて書けるよ。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">h1</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">color</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">blue</span><span style="color:#cdd6f4;">;</span>        <span style="color:#6c7086;">/* 文字色 */</span>
  <span style="color:#fab387;">font-size</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">32px</span><span style="color:#cdd6f4;">;</span>     <span style="color:#6c7086;">/* 文字サイズ */</span>
  <span style="color:#fab387;">text-align</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">center</span><span style="color:#cdd6f4;">;</span>  <span style="color:#6c7086;">/* 中央揃え */</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-warn">⚠️ セミコロンを忘れると次のプロパティが無効になるので注意！</div>
          <div class="ls-note">💡 CSS コメントは <code style="background:#1e1e2e;color:#6c7086;padding:1px 5px;border-radius:3px;">/* ... */</code> で書く。ブラウザには表示されないメモ。</div>`
    },
    {
      title: 'HTMLへの書き方（&lt;style&gt; タグ）',
      html: `
          <p>演習では HTML の <code style="background:#f3f4f6;padding:2px 6px;border-radius:4px;">&lt;head&gt;</code> 内に <code style="background:#f3f4f6;padding:2px 6px;border-radius:4px;">&lt;style&gt;</code> タグを置いてCSSを書くよ。</p>
          <div class="ls-code" style="font-size:0.82rem;">
<span style="color:#a6e3a1;">&lt;!DOCTYPE html&gt;</span>
<span style="color:#a6e3a1;">&lt;html lang="ja"&gt;</span>
<span style="color:#a6e3a1;">&lt;head&gt;</span>
  <span style="color:#a6e3a1;">&lt;meta charset="UTF-8"&gt;</span>
  <span style="color:#89b4fa;">&lt;style&gt;</span>
    <span style="color:#f9a8d4;">p</span> <span style="color:#cdd6f4;">{</span> <span style="color:#fab387;">color</span>: <span style="color:#a6e3a1;">red</span>; <span style="color:#cdd6f4;">}</span>
    <span style="color:#f9a8d4;">h1</span> <span style="color:#cdd6f4;">{</span> <span style="color:#fab387;">font-size</span>: <span style="color:#a6e3a1;">32px</span>; <span style="color:#cdd6f4;">}</span>
  <span style="color:#89b4fa;">&lt;/style&gt;</span>
<span style="color:#a6e3a1;">&lt;/head&gt;</span>
<span style="color:#a6e3a1;">&lt;body&gt;</span>
  <span style="color:#cdd6f4;">&lt;h1&gt;</span>タイトル<span style="color:#cdd6f4;">&lt;/h1&gt;</span>
  <span style="color:#cdd6f4;">&lt;p&gt;</span>テキスト<span style="color:#cdd6f4;">&lt;/p&gt;</span>
<span style="color:#a6e3a1;">&lt;/body&gt;</span>
<span style="color:#a6e3a1;">&lt;/html&gt;</span>
          </div>
          <div class="ls-note">✅ これで CSS の基本構造はOK！演習で実際に書いてみよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 p と h1 にスタイルを当てよう',
    taskDesc: '&lt;style&gt; タグの中に CSS を書いて、やることリストをクリアしよう！',
    useTags: ['color', 'font-size'],
    requirements: [
      { selector: 'h1', property: 'color',     value: 'blue',  pts: 35 },
      { selector: 'p',  property: 'font-size',                  pts: 30 },
      { selector: 'p',  property: 'color',                      pts: 35 },
    ],
    hint: 'h1 { color: blue; } のように書こう。\np には font-size と color を両方指定しよう！\n値の例: 18px / red / green / #333 など',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <style>
    /* ここに CSS を書こう！ */

    h1 {
      /* color を blue にしよう */
    }

    p {
      /* font-size を設定しよう（例: 18px） */
      /* color も設定しよう */
    }

  </style>
</head>
<body>
  <h1>CSSの練習</h1>
  <p>テキストにスタイルを当ててみよう！</p>
</body>
</html>`
  }
};
