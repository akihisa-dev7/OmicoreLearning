/* ── Lesson 10: script タグ ── */
const LESSON_10 = {
  id: 'script', label: 'scriptタグ', icon: '⚙️',
  slides: [
    {
      title: 'script タグ = HTMLにJavaScriptを組み込む',
      html: `
          <p>HTML の中に JavaScript を書くには <strong>script</strong> タグを使う。</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#ede9fe;">
              <strong style="color:#7c3aed;">インライン（直接書く）</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.76rem;">
<span style="color:#89b4fa;">&lt;script&gt;</span>
  console.log("Hello!");
  alert("ようこそ！");
<span style="color:#89b4fa;">&lt;/script&gt;</span></div>
            </div>
            <div class="ls-col" style="background:#dbeafe;">
              <strong style="color:#1d4ed8;">外部ファイルを読み込む</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.76rem;">
<span style="color:#89b4fa;">&lt;script</span>
  <span style="color:#a6e3a1;">src</span>="app.js"
<span style="color:#89b4fa;">&gt;&lt;/script&gt;</span></div>
            </div>
          </div>
          <div class="ls-note">💡 実務では外部ファイルに分けて書くのが基本。インラインはテスト・学習時に便利！</div>`
    },
    {
      title: 'script タグを書く場所',
      html: `
          <p>script をどこに書くかで動作が変わる。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #dc2626;">
              <strong style="color:#dc2626;">head の中</strong>：HTMLが読み込まれる前に実行される<br>
              <span style="font-size:0.8rem;color:#888;">→ HTML要素にアクセスしようとしても「まだない」のでエラーになりやすい</span>
            </div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;">
              <strong style="color:#15803d;">&lt;/body&gt; の直前（推奨）</strong>：HTML全体が読まれてから実行される<br>
              <span style="font-size:0.8rem;color:#888;">→ 安全に要素を操作できる</span>
            </div>
          </div>
          <div class="ls-code" style="font-size:0.78rem;">
  <span style="color:#6c7086;">...本文...</span>
  <span style="color:#89b4fa;">&lt;script</span> <span style="color:#a6e3a1;">src</span>="app.js"<span style="color:#89b4fa;">&gt;&lt;/script&gt;</span>
<span style="color:#89b4fa;">&lt;/body&gt;</span>
          </div>`
    },
    {
      title: 'defer / async 属性',
      html: `
          <p>head に書くときは <strong>defer</strong> か <strong>async</strong> を付けると安全。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;">
              <strong>defer</strong>：HTMLを全部読み終えてから実行（順番を守る）<br>
              <div class="ls-code" style="font-size:0.76rem;margin-top:4px;">&lt;script src="app.js" <span style="color:#a6e3a1;">defer</span>&gt;&lt;/script&gt;</div>
            </div>
            <div class="ls-list-item" style="border-left:4px solid #f97316;">
              <strong>async</strong>：読み込めたらすぐ実行（順番バラバラ）<br>
              <div class="ls-code" style="font-size:0.76rem;margin-top:4px;">&lt;script src="app.js" <span style="color:#a6e3a1;">async</span>&gt;&lt;/script&gt;</div>
            </div>
          </div>
          <div class="ls-note">✅ 迷ったら <strong>defer</strong> を使おう。演習でインラインと外部どちらも書いてみよう！</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 script タグを正しく書こう',
    taskDesc: 'インラインJSと外部ファイル読み込みの両方を書いてみよう！',
    useTags: ['script', 'title'],
    requirements: [
      { tag: 'title',  text: 'はじめてのJS',    pts: 20 },
      { tag: 'script', contains: 'console.log', pts: 40 },
      { tag: 'script', attr: 'src',             pts: 40 },
    ],
    hint: 'title タグに「はじめてのJS」と書こう。\n</body> の前にインライン script で console.log("Hello!") を書こう。\n別の script に src="app.js" を付けて外部ファイルも読み込もう。',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <!-- title に「はじめてのJS」と書こう -->
  <title></title>

  <!-- src="app.js" の script タグを書こう -->

</head>
<body>
  <h1>JavaScriptのテスト</h1>

  <!-- console.log("Hello!") を書いた script タグを書こう -->

</body>
</html>`
  }
};
