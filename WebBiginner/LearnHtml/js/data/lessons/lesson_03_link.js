/* ── Lesson 03: リンク ── */
const LESSON_03 = {
  id: 'link', label: 'リンク', icon: '🔗',
  slides: [
    {
      title: 'a タグ = クリックできるリンク',
      html: `
          <p>a タグはクリックすると別のページへ飛べるリンクを作る。</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;a</span> <span style="color:#a6e3a1;">href</span>="https://www.google.com"<span style="color:#89b4fa;">&gt;</span>Googleへ<span style="color:#89b4fa;">&lt;/a&gt;</span>
          </div>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #1d4ed8;"><strong>href</strong>：行き先のURL。これがないとリンクにならない</div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;">タグで囲んだテキストがリンクとして表示される</div>
          </div>
          <div class="ls-note">💡 a は anchor（アンカー）の略！</div>`
    },
    {
      title: 'target 属性で開き方を変える',
      html: `
          <p>リンクをどこで開くかを <strong>target</strong> 属性で指定できる。</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#dbeafe;"><strong style="color:#1d4ed8;">同じタブ</strong>（デフォルト）<div class="ls-code" style="margin-top:8px;font-size:0.78rem;">&lt;a href="..."&gt;リンク&lt;/a&gt;</div></div>
            <div class="ls-col" style="background:#dcfce7;"><strong style="color:#15803d;">新しいタブ</strong><div class="ls-code" style="margin-top:8px;font-size:0.78rem;">&lt;a href="..." <span style="color:#a6e3a1;">target="_blank"</span>&gt;リンク&lt;/a&gt;</div></div>
          </div>
          <div class="ls-note">💡 外部サイトへのリンクは target="_blank" が親切！</div>`
    },
    {
      title: 'ページ内リンク',
      html: `
          <p>同じページ内の特定の場所へジャンプするリンクも作れる。</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;h2</span> <span style="color:#a6e3a1;">id</span>="section2"<span style="color:#89b4fa;">&gt;</span>セクション2<span style="color:#89b4fa;">&lt;/h2&gt;</span>
<span style="color:#89b4fa;">&lt;a</span> <span style="color:#a6e3a1;">href</span>="#section2"<span style="color:#89b4fa;">&gt;</span>↓ セクション2へ<span style="color:#89b4fa;">&lt;/a&gt;</span>
          </div>
          <div class="ls-note">✅ 準備完了！リンクを書いてみよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 おすすめサイト紹介ページを作ろう',
    taskDesc: '指定通りにリンクを書いてみよう！URL は完全一致が必要だよ。',
    useTags: ['h1', 'h2', 'p', 'a'],
    requirements: [
      { tag: 'h1', text: 'おすすめサイト',                                pts: 15 },
      { tag: 'h2', text: 'Google',                                         pts: 20 },
      { tag: 'a',  attr: 'href', attrValue: 'https://www.google.com',      pts: 30 },
      { tag: 'a',  attr: 'target', attrValue: '_blank',                    pts: 20 },
      { tag: 'p',  contains: '検索',                                       pts: 15 },
    ],
    hint: '<a href="https://www.google.com" target="_blank">Google</a>\nURL は https://www.google.com と完全一致で書こう。\np には「検索」という言葉を入れよう。',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
</head>
<body>

  <!-- h1 に「おすすめサイト」と書こう -->

  <!-- h2 に「Google」と書こう -->
  <!-- a タグで https://www.google.com へのリンクを作ろう -->
  <!-- target="_blank" で新しいタブで開こう -->
  <!-- p に「検索」という言葉を入れよう -->

</body>
</html>`
  }
};
