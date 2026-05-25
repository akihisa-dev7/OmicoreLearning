/* ── Lesson 00: HTML5 セマンティックタグ ── */
const LESSON_00 = {
  id: 'semantic', label: 'HTML5タグ', icon: '🏗️',
  slides: [
    {
      title: 'HTML5 のセマンティックタグって？',
      html: `
          <p>HTML5 から登場した「<strong>意味のあるタグ</strong>」のこと。<br>
          div だけで作るより、ページの構造が一目でわかるようになるよ！</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#fee2e2;">
              <strong style="color:#dc2626;">❌ 昔のやり方</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.78rem;"><span style="color:#89b4fa;">&lt;div</span> id="header"<span style="color:#89b4fa;">&gt;</span>...&lt;/div&gt;
<span style="color:#89b4fa;">&lt;div</span> id="nav"<span style="color:#89b4fa;">&gt;</span>...&lt;/div&gt;
<span style="color:#89b4fa;">&lt;div</span> id="main"<span style="color:#89b4fa;">&gt;</span>...&lt;/div&gt;
<span style="color:#89b4fa;">&lt;div</span> id="footer"<span style="color:#89b4fa;">&gt;</span>...&lt;/div&gt;</div>
            </div>
            <div class="ls-col" style="background:#dcfce7;">
              <strong style="color:#15803d;">✅ HTML5 のやり方</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.78rem;"><span style="color:#89b4fa;">&lt;header&gt;</span>...&lt;/header&gt;
<span style="color:#89b4fa;">&lt;nav&gt;</span>...&lt;/nav&gt;
<span style="color:#89b4fa;">&lt;main&gt;</span>...&lt;/main&gt;
<span style="color:#89b4fa;">&lt;footer&gt;</span>...&lt;/footer&gt;</div>
            </div>
          </div>
          <div class="ls-note">💡 タグ名を見るだけでページのどの部分かわかる！これが「セマンティック（意味的）」という意味。</div>`
    },
    {
      title: 'ページを構成する主なタグ',
      html: `
          <p>よく使う HTML5 セマンティックタグを覚えよう。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;"><strong style="color:#7c3aed;">&lt;header&gt;</strong>：ページや記事のヘッダー</div>
            <div class="ls-list-item" style="border-left:4px solid #1d4ed8;"><strong style="color:#1d4ed8;">&lt;nav&gt;</strong>：ナビゲーションメニュー</div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;"><strong style="color:#15803d;">&lt;main&gt;</strong>：メインコンテンツ（1ページに1つ）</div>
            <div class="ls-list-item" style="border-left:4px solid #f97316;"><strong style="color:#f97316;">&lt;section&gt;</strong>：コンテンツのまとまり</div>
            <div class="ls-list-item" style="border-left:4px solid #dc2626;"><strong style="color:#dc2626;">&lt;article&gt;</strong>：独立した記事</div>
            <div class="ls-list-item" style="border-left:4px solid #6b7280;"><strong style="color:#6b7280;">&lt;aside&gt;</strong>：補足情報・サイドバー</div>
            <div class="ls-list-item" style="border-left:4px solid #9333ea;"><strong style="color:#9333ea;">&lt;footer&gt;</strong>：フッター</div>
          </div>`
    },
    {
      title: 'ページ全体の構造イメージ',
      html: `
          <p>実際のページはこんな構造になっているよ。</p>
          <div class="ls-preview-box" style="padding:10px;font-size:0.8rem;font-family:monospace;line-height:2;">
            <div style="border:2px solid #7c3aed;border-radius:8px;padding:6px 10px;margin-bottom:4px;background:#ede9fe;color:#4c1d95;">&lt;header&gt; サイト名・キャッチコピー &lt;/header&gt;</div>
            <div style="border:2px solid #1d4ed8;border-radius:8px;padding:6px 10px;margin-bottom:4px;background:#dbeafe;color:#1e3a8a;">&lt;nav&gt; メニュー1 / メニュー2 / メニュー3 &lt;/nav&gt;</div>
            <div style="border:2px solid #15803d;border-radius:8px;padding:6px 10px;margin-bottom:4px;background:#dcfce7;color:#14532d;">
              &lt;main&gt;<br>
              &nbsp;&nbsp;<span style="border:1.5px solid #f97316;border-radius:6px;padding:2px 8px;background:#fff7ed;color:#7c2d12;">&lt;section&gt; 特集 &lt;/section&gt;</span><br>
              &lt;/main&gt;
            </div>
            <div style="border:2px solid #9333ea;border-radius:8px;padding:6px 10px;background:#fae8ff;color:#581c87;">&lt;footer&gt; © 2025 MyWebsite &lt;/footer&gt;</div>
          </div>
          <div class="ls-note">✅ 意味が伝わるタグを選ぶことが大事！演習で書いてみよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 ページの骨格を指定通りに作ろう',
    taskDesc: '下のやることリストを全部クリアしよう！内容もぴったり合わせれば満点！',
    useTags: ['header', 'nav', 'main', 'section', 'footer', 'h1'],
    requirements: [
      { tag: 'h1',      text: 'ようこそ！私のサイトへ', pts: 20 },
      { tag: 'header',                                   pts: 15 },
      { tag: 'nav',                                      pts: 15 },
      { tag: 'main',                                     pts: 15 },
      { tag: 'section', parent: 'main',                  pts: 20 },
      { tag: 'footer',  text: '© 2025 私のサイト',       pts: 15 },
    ],
    hint: 'header の中に h1 を入れて、main の中に section を入れよう。\nfooter には「© 2025 私のサイト」をそのまま書けばOK！',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
</head>
<body>

<header>
  <!-- h1 に「ようこそ！私のサイトへ」と書こう -->

</header>

<nav>
  ホーム / プロフィール / お問い合わせ
</nav>

<main>
  <section>
    <p>ここがメインコンテンツ</p>
  </section>
</main>

<footer>
  <!-- 「© 2025 私のサイト」と書こう -->

</footer>

</body>
</html>`
  }
};
