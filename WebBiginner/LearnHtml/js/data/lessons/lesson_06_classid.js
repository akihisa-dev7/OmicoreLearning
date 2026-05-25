/* ── Lesson 06: class と id ── */
const LESSON_06 = {
  id: 'classid', label: 'class/id', icon: '🏷️',
  slides: [
    {
      title: 'id 属性 = 要素にひとつだけの名前をつける',
      html: `
          <p><strong>id</strong> はページ全体でただ1つの名前。一人一人に学籍番号があるイメージ。</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;h1</span> <span style="color:#a6e3a1;">id</span>="site-title"<span style="color:#89b4fa;">&gt;</span>マイサイト<span style="color:#89b4fa;">&lt;/h1&gt;</span>
<span style="color:#89b4fa;">&lt;p</span>  <span style="color:#a6e3a1;">id</span>="intro-text"<span style="color:#89b4fa;">&gt;</span>自己紹介文<span style="color:#89b4fa;">&lt;/p&gt;</span>
          </div>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #f97316;"><strong>ページ内で同じ id は1回しか使えない</strong></div>
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;">JavaScript で <code style="background:#1e1e38;color:#89b4fa;padding:1px 6px;border-radius:4px;">getElementById("site-title")</code> で取得できる</div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;">CSS では <code style="background:#1e2e1e;color:#a6e3a1;padding:1px 6px;border-radius:4px;">#site-title { color: red; }</code> のように使う</div>
          </div>
          <div class="ls-note">💡 id は <strong>#</strong>（シャープ）でCSSが当たる。 JavaScript の「呼び出しボタン」のイメージ！</div>`
    },
    {
      title: 'class 属性 = 複数の要素にグループ名をつける',
      html: `
          <p><strong>class</strong> はグループのラベル。同じ名前を何個でも使える。</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;div</span> <span style="color:#a6e3a1;">class</span>="card"<span style="color:#89b4fa;">&gt;</span>カード1<span style="color:#89b4fa;">&lt;/div&gt;</span>
<span style="color:#89b4fa;">&lt;div</span> <span style="color:#a6e3a1;">class</span>="card"<span style="color:#89b4fa;">&gt;</span>カード2<span style="color:#89b4fa;">&lt;/div&gt;</span>
<span style="color:#89b4fa;">&lt;div</span> <span style="color:#a6e3a1;">class</span>="card highlight"<span style="color:#89b4fa;">&gt;</span>カード3（複数クラス）<span style="color:#89b4fa;">&lt;/div&gt;</span>
          </div>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#ede9fe;">
              <strong style="color:#7c3aed;">CSS での使い方</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.78rem;"><span style="color:#fab387;">.card</span> {
  background: #ddd;
  padding: 10px;
}</div>
            </div>
            <div class="ls-col" style="background:#dbeafe;">
              <strong style="color:#1d4ed8;">JS での使い方</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.78rem;">document
  .<span style="color:#fab387;">querySelectorAll</span>(<span style="color:#a6e3a1;">".card"</span>)</div>
            </div>
          </div>
          <div class="ls-note">💡 class は <strong>.</strong>（ドット）でCSSが当たる。スペースで複数のクラスを同時に付けられる！</div>`
    },
    {
      title: 'id vs class — どちらを使う？',
      html: `
          <p>使い分けのポイントを覚えよう。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #f97316;">
              <strong style="color:#f97316;">id</strong> を使う場面：ページヘッダー、フッター、モーダルなど「1回しか現れない」要素
            </div>
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;">
              <strong style="color:#7c3aed;">class</strong> を使う場面：カード、ボタン、リストアイテムなど「繰り返し現れる」要素
            </div>
          </div>
          <div class="ls-preview-box" style="font-size:0.82rem;font-family:monospace;">
            <span style="color:#f97316;">&lt;header</span> <span style="color:#a6e3a1;">id</span>="main-header"<span style="color:#f97316;">&gt;</span>   ← ページに1つ<br>
            <span style="color:#7c3aed;">&lt;div</span>    <span style="color:#a6e3a1;">class</span>="card"<span style="color:#7c3aed;">&gt;</span>         ← 何個でも<br>
            <span style="color:#7c3aed;">&lt;button</span> <span style="color:#a6e3a1;">class</span>="btn btn-blue"<span style="color:#7c3aed;">&gt;</span> ← 複数クラス
          </div>
          <div class="ls-note">✅ JS を学ぶと id・class を使って要素を自由に操作できるようになる！演習で書いてみよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 id と class を正しく付けよう',
    taskDesc: '指定通りの id・class 属性を書こう！JavaScript が要素を見つけられるようになるよ。',
    useTags: ['h1', 'p', 'div', 'span'],
    requirements: [
      { tag: 'h1',   attr: 'id',    attrValue: 'site-title', pts: 25 },
      { tag: 'p',    attr: 'class', attrValue: 'intro',      pts: 25 },
      { tag: 'div',  attr: 'class', attrValue: 'card',       pts: 25 },
      { tag: 'span', attr: 'id',    attrValue: 'username',   pts: 25 },
    ],
    hint: 'id はその要素だけの名前: id="site-title"\nclass はグループ名: class="card"\n属性値は完全一致（スペースや大文字に注意）。',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
</head>
<body>

  <!-- h1 に id="site-title" を付けよう -->
  <h1>マイサイト</h1>

  <!-- p に class="intro" を付けよう -->
  <p>ここに自己紹介を書きます。</p>

  <!-- div に class="card" を付けよう -->
  <div>
    <!-- span に id="username" を付けよう -->
    <span>山田花子</span>
  </div>

</body>
</html>`
  }
};
