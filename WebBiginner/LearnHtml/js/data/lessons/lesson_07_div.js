/* ── Lesson 07: div / span ── */
const LESSON_07 = {
  id: 'div', label: 'ボックス', icon: '📦',
  slides: [
    {
      title: 'div = ブロックをまとめる箱',
      html: `
          <p>div タグはコンテンツをグループ化する「箱」。CSS でスタイルを当てるときに使う。</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;div&gt;</span>
  <span style="color:#a6e3a1;">&lt;h2&gt;</span>自己紹介<span style="color:#a6e3a1;">&lt;/h2&gt;</span>
  <span style="color:#a6e3a1;">&lt;p&gt;</span>名前：田中<span style="color:#a6e3a1;">&lt;/p&gt;</span>
<span style="color:#89b4fa;">&lt;/div&gt;</span>
          </div>
          <div class="ls-note">💡 div はブロックレベル要素。前後に自動で改行が入る。</div>`
    },
    {
      title: 'span = テキストの一部を囲む',
      html: `
          <p>span タグはテキストの中の一部だけを囲むインライン要素。</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;p&gt;</span>今日の気温は<span style="color:#a6e3a1;">&lt;span</span> style="color:red;"<span style="color:#a6e3a1;">&gt;</span>35度<span style="color:#a6e3a1;">&lt;/span&gt;</span>でした。<span style="color:#89b4fa;">&lt;/p&gt;</span>
          </div>
          <div class="ls-preview-box">今日の気温は <span style="color:red;">35度</span> でした。</div>`
    },
    {
      title: 'class 属性でスタイルを当てる',
      html: `
          <p>div に <strong>class</strong> や <strong>style</strong> 属性を付けると見た目を変えられる。</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;div</span> style="background:#ede9fe;padding:16px;border-radius:8px;"<span style="color:#89b4fa;">&gt;</span>
  <span style="color:#a6e3a1;">&lt;h2&gt;</span>カードタイトル<span style="color:#a6e3a1;">&lt;/h2&gt;</span>
<span style="color:#89b4fa;">&lt;/div&gt;</span>
          </div>
          <div class="ls-note">✅ CSS は次のステップ。まずは div と span の使い方を覚えよう！</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 カード型プロフィールページを作ろう',
    taskDesc: '指定通りにカードを作ろう！div に style を付けて見た目も整えよう。',
    useTags: ['div', 'span', 'h1', 'h2', 'p'],
    requirements: [
      { tag: 'h1',   text: 'プロフィール',           pts: 20 },
      { tag: 'div',  attr: 'style',                   pts: 25 },
      { tag: 'h2',   text: '自己紹介', parent: 'div', pts: 25 },
      { tag: 'span', text: '山田花子',                pts: 30 },
    ],
    hint: 'div に style="background:#ede9fe;padding:16px;border-radius:8px;" を付けよう。\n<h2>自己紹介</h2> は div の中に入れよう。\nspan に「山田花子」を書いて色を付けてみよう。',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
</head>
<body>

  <!-- h1 に「プロフィール」と書こう -->

  <!-- div に style 属性でデザインを付けよう -->
  <div style="">
    <!-- h2 に「自己紹介」と書こう -->

    <!-- p の中に span で「山田花子」と書こう -->
    <p>名前：<span></span></p>
  </div>

</body>
</html>`
  }
};
