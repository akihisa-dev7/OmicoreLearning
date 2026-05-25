/* ── Lesson 08: DOM操作 ── */
const LESSON_08 = {
  id: 'dom', label: 'DOM操作', icon: '🖥️',
  chapter: 4, chapterName: '第4章 DOM & イベント',
  terms: ['DOM', 'querySelector', 'textContent', 'innerHTML', 'element.style'],
  slides: [
    {
      title: 'DOM とは？',
      html: `
          <p><strong>DOM</strong>（Document Object Model）は HTML をツリー構造で表したもの。JavaScript から操作できる。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:3px solid #f59e0b;">
              <strong style="color:#f59e0b;">querySelector</strong>：CSS セレクターで要素を1つ取得
            </div>
            <div class="ls-list-item" style="border-left:3px solid #f59e0b;">
              <strong style="color:#f59e0b;">querySelectorAll</strong>：一致する全要素を取得（NodeList）
            </div>
          </div>
          <div class="ls-code"><span style="color:#c792ea;">const</span> title = document.querySelector(<span style="color:#c3e88d;">"#title"</span>);
<span style="color:#c792ea;">const</span> items = document.querySelectorAll(<span style="color:#c3e88d;">".item"</span>);</div>`
    },
    {
      title: 'テキストとスタイルを変える',
      html: `
          <p>取得した要素の中身や見た目を変更できる。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> el = document.querySelector(<span style="color:#c3e88d;">"h1"</span>);

<span style="color:#546e7a;">// テキストを変える</span>
el.textContent = <span style="color:#c3e88d;">"新しいタイトル"</span>;

<span style="color:#546e7a;">// スタイルを変える</span>
el.style.color = <span style="color:#c3e88d;">"red"</span>;
el.style.fontSize = <span style="color:#c3e88d;">"2rem"</span>;</div>
          <div class="ls-note">💡 style プロパティ名はキャメルケース：<code>font-size</code> → <code>fontSize</code></div>`
    },
    {
      title: '要素の作成と追加',
      html: `
          <p>新しい要素を動的に追加できる。</p>
          <div class="ls-code"><span style="color:#546e7a;">// 新しい li 要素を作成</span>
<span style="color:#c792ea;">const</span> li = document.createElement(<span style="color:#c3e88d;">"li"</span>);
li.textContent = <span style="color:#c3e88d;">"新しいアイテム"</span>;

<span style="color:#546e7a;">// ul に追加</span>
<span style="color:#c792ea;">const</span> ul = document.querySelector(<span style="color:#c3e88d;">"ul"</span>);
ul.appendChild(li);</div>
          <div class="ls-note">✅ <code>createElement</code> → <code>textContent</code> → <code>appendChild</code> の流れを覚えよう！</div>`
    }
  ],
  challenge: {
    type: 'dom',
    taskTitle: '🎯 JS で色を変えよう',
    taskDesc: 'querySelector で #message を取得し、テキストを "JavaScriptで変えた！" に、色を "red" に変えよう！',
    useConcepts: ['querySelector', 'textContent', 'style.color'],
    requirements: [
      { selector: '#message', textContent: 'JavaScriptで変えた！', pts: 50, desc: '#message のテキストが変わっている' },
      { selector: '#message', style: 'color', value: 'red', pts: 50, desc: '#message の色が red になっている' },
    ],
    hint: 'const el = document.querySelector("#message");\nel.textContent = "JavaScriptで変えた！";\nel.style.color = "red";',
    answer: 'const el = document.querySelector("#message");\nel.textContent = "JavaScriptで変えた！";\nel.style.color = "red";',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: sans-serif; padding: 40px; }
    #message { font-size: 1.5rem; font-weight: bold; }
  </style>
</head>
<body>
  <p id="message">ここが変わるよ！</p>
  <script>
    // #message を取得してテキストと色を変えよう
    const el = document.querySelector("#message");
    // textContent を "JavaScriptで変えた！" に変えよう

    // style.color を "red" に変えよう

  </script>
</body>
</html>`
  }
};
