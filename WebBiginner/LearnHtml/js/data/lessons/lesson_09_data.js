/* ── Lesson 09: data-* 属性 ── */
const LESSON_09 = {
  id: 'data', label: 'data-*属性', icon: '🗂️',
  slides: [
    {
      title: 'data-* 属性 = HTMLにデータを埋め込む',
      html: `
          <p>HTML タグに自分で名前をつけてデータを持たせる仕組み。<br>
          <strong>data-</strong> のあとに好きな名前をつけられる。</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;div</span>
  <span style="color:#a6e3a1;">data-id</span>="42"
  <span style="color:#a6e3a1;">data-category</span>="food"
  <span style="color:#a6e3a1;">data-price</span>="980"
<span style="color:#89b4fa;">&gt;</span>
  カレーライス
<span style="color:#89b4fa;">&lt;/div&gt;</span>
          </div>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #1d4ed8;">必ず <strong>data-</strong> から始める</div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;">名前は小文字・ハイフン区切りで書く（大文字はNG）</div>
            <div class="ls-list-item" style="border-left:4px solid #f97316;">値は文字列として何でも入れられる</div>
          </div>
          <div class="ls-note">💡 ページを見る人には見えないけど、JavaScript が読み取れるデータ！</div>`
    },
    {
      title: 'JavaScript から dataset で取得する',
      html: `
          <p>JS では <strong>element.dataset</strong> プロパティで data-* の値を読める。</p>
          <div class="ls-code" style="font-size:0.82rem;">
<span style="color:#cdd6f4;">&lt;!-- HTML --&gt;</span>
<span style="color:#89b4fa;">&lt;button</span> <span style="color:#a6e3a1;">data-action</span>="buy" <span style="color:#a6e3a1;">data-item-id</span>="5"<span style="color:#89b4fa;">&gt;</span>購入<span style="color:#89b4fa;">&lt;/button&gt;</span>

<span style="color:#cdd6f4;">// JavaScript</span>
<span style="color:#fab387;">const</span> btn = document.<span style="color:#89b4fa;">querySelector</span>(<span style="color:#a6e3a1;">"button"</span>);
console.<span style="color:#89b4fa;">log</span>(btn.dataset.<span style="color:#fab387;">action</span>);   <span style="color:#6c7086;">// "buy"</span>
console.<span style="color:#89b4fa;">log</span>(btn.dataset.<span style="color:#fab387;">itemId</span>);  <span style="color:#6c7086;">// "5" ← ハイフンがキャメルケースに</span>
          </div>
          <div class="ls-note">💡 <strong>data-item-id</strong> → JS では <strong>dataset.itemId</strong> に自動変換される！</div>`
    },
    {
      title: 'どんな場面で使う？',
      html: `
          <p>実際の Web アプリでよく登場する使い方を覚えよう。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;">🛒 <strong>カート・ECサイト</strong>：商品 ID・価格をボタンに持たせる</div>
            <div class="ls-list-item" style="border-left:4px solid #1d4ed8;">❤️ <strong>いいねボタン</strong>：投稿 ID を data-post-id で管理</div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;">🎨 <strong>テーマ切替</strong>：data-theme="dark" でスタイル切替</div>
            <div class="ls-list-item" style="border-left:4px solid #f97316;">📊 <strong>グラフ・アニメーション</strong>：data-value="75" で数値を渡す</div>
          </div>
          <div class="ls-preview-box" style="font-size:0.82rem;font-family:monospace;">
<span style="color:#89b4fa;">&lt;button</span> <span style="color:#a6e3a1;">data-action</span>="like" <span style="color:#a6e3a1;">data-post-id</span>="101"<span style="color:#89b4fa;">&gt;</span>❤️ いいね<span style="color:#89b4fa;">&lt;/button&gt;</span>
          </div>
          <div class="ls-note">✅ JS と組み合わせると強力！まずは書き方を演習で練習しよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 data-* 属性で商品カードを作ろう',
    taskDesc: '指定の data-* 属性を正確に書こう！属性名・値ともに完全一致が必要だよ。',
    useTags: ['div', 'button', 'span', 'p'],
    requirements: [
      { tag: 'div',    attr: 'data-id',       attrValue: '1',    pts: 30 },
      { tag: 'button', attr: 'data-action',   attrValue: 'buy',  pts: 35 },
      { tag: 'span',   attr: 'data-category', attrValue: 'food', pts: 35 },
    ],
    hint: '<div data-id="1"> で商品IDを付けよう。\n<button data-action="buy"> で購入ボタン。\n<span data-category="food"> でカテゴリを付けよう。',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
</head>
<body>

  <!-- div に data-id="1" を付けよう -->
  <div>
    <p>カレーライス</p>

    <!-- span に data-category="food" を付けよう -->
    <span>食べ物</span>

    <!-- button に data-action="buy" を付けよう -->
    <button>購入する</button>
  </div>

</body>
</html>`
  }
};
