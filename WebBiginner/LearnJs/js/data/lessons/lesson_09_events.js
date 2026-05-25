/* ── Lesson 09: イベント ── */
const LESSON_09 = {
  id: 'events', label: 'イベント', icon: '🎯',
  chapter: 4, chapterName: '第4章 DOM & イベント',
  terms: ['イベント (Event)', 'addEventListener', 'classList', 'コールバック関数'],
  slides: [
    {
      title: 'addEventListener',
      html: `
          <p>要素にイベント（クリックなど）を監視させる。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> btn = document.querySelector(<span style="color:#c3e88d;">"#btn"</span>);

btn.addEventListener(<span style="color:#c3e88d;">"click"</span>, () => {
  <span style="color:#c792ea;">console</span>.log(<span style="color:#c3e88d;">"ボタンが押された！"</span>);
});</div>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:3px solid #f59e0b;font-size:0.8rem;"><code>"click"</code>：クリック</div>
            <div class="ls-list-item" style="border-left:3px solid #f59e0b;font-size:0.8rem;"><code>"input"</code>：テキスト入力</div>
            <div class="ls-list-item" style="border-left:3px solid #f59e0b;font-size:0.8rem;"><code>"mouseover"</code>：マウスが乗った</div>
          </div>`
    },
    {
      title: 'classList でクラスを操作',
      html: `
          <p>クリックのたびにクラスを切り替えてスタイルを変える。</p>
          <div class="ls-code">btn.addEventListener(<span style="color:#c3e88d;">"click"</span>, () => {
  <span style="color:#546e7a;">// active クラスをトグル（追加/削除）</span>
  box.classList.toggle(<span style="color:#c3e88d;">"active"</span>);
});

<span style="color:#546e7a;">// その他のメソッド</span>
el.classList.add(<span style="color:#c3e88d;">"show"</span>);
el.classList.remove(<span style="color:#c3e88d;">"show"</span>);
el.classList.contains(<span style="color:#c3e88d;">"show"</span>); <span style="color:#546e7a;">// true/false</span></div>`
    },
    {
      title: 'input イベント',
      html: `
          <p>テキストフィールドの入力を監視できる。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> input = document.querySelector(<span style="color:#c3e88d;">"input"</span>);
<span style="color:#c792ea;">const</span> display = document.querySelector(<span style="color:#c3e88d;">"#display"</span>);

input.addEventListener(<span style="color:#c3e88d;">"input"</span>, (e) => {
  display.textContent = e.target.value;
});</div>
          <div class="ls-note">✅ <code>e.target.value</code> で入力中のテキストを取得できる！リアルタイム反映に使う。</div>`
    }
  ],
  challenge: {
    type: 'dom',
    taskTitle: '🎯 カウンターを作ろう',
    taskDesc: 'ボタンをクリックするたびにカウントが増える仕組みを作ろう！#count の textContent が増えていくこと。',
    useConcepts: ['addEventListener', 'textContent', 'let'],
    requirements: [
      { selector: '#btn',   attr: 'id', pts: 30, desc: '#btn ボタンが存在する' },
      { selector: '#count', attr: 'id', pts: 30, desc: '#count 要素が存在する' },
      { selector: 'script', attr: null, pts: 40, desc: 'addEventListener が使われている（スクリプトがある）' },
    ],
    hint: 'let count = 0;\nconst btn = document.querySelector("#btn");\nconst countEl = document.querySelector("#count");\nbtn.addEventListener("click", () => {\n  count++;\n  countEl.textContent = count;\n});',
    answer: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: sans-serif; padding: 40px; text-align: center; }
    #count { font-size: 3rem; font-weight: bold; color: #f59e0b; margin: 20px; }
    button { padding: 10px 24px; font-size: 1rem; background: #f59e0b; border: none; border-radius: 8px; color: white; cursor: pointer; }
  </style>
</head>
<body>
  <div id="count">0</div>
  <button id="btn">カウントアップ</button>
  <script>
    let count = 0;
    const btn = document.querySelector("#btn");
    const countEl = document.querySelector("#count");
    btn.addEventListener("click", () => {
      count++;
      countEl.textContent = count;
    });
  </script>
</body>
</html>`,
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: sans-serif; padding: 40px; text-align: center; }
    #count { font-size: 3rem; font-weight: bold; color: #f59e0b; margin: 20px; }
    button { padding: 10px 24px; font-size: 1rem; background: #f59e0b; border: none; border-radius: 8px; color: white; cursor: pointer; }
  </style>
</head>
<body>
  <div id="count">0</div>
  <button id="btn">カウントアップ</button>
  <script>
    // let count = 0; から始めよう
    // querySelector で #btn と #count を取得
    // addEventListener("click", ...) でカウントを増やそう
  </script>
</body>
</html>`
  }
};
