/* ── Lesson 05: リスト ── */
const LESSON_05 = {
  id: 'list', label: 'リスト', icon: '📋',
  slides: [
    {
      title: 'ul と ol の 2 種類がある',
      html: `
          <p>リストを作るタグは 2 種類。使い分けが大事！</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#ede9fe;">
              <strong style="color:#7c3aed;">ul</strong> = 順序なし
              <div class="ls-preview-box" style="margin-top:8px;"><ul style="margin:0;padding-left:20px;font-size:0.88rem;"><li>りんご</li><li>バナナ</li></ul></div>
              <p style="font-size:0.8rem;color:#888;margin-top:6px;">買い物リスト・特徴一覧など</p>
            </div>
            <div class="ls-col" style="background:#dbeafe;">
              <strong style="color:#1d4ed8;">ol</strong> = 順序あり
              <div class="ls-preview-box" style="margin-top:8px;"><ol style="margin:0;padding-left:20px;font-size:0.88rem;"><li>材料を切る</li><li>炒める</li></ol></div>
              <p style="font-size:0.8rem;color:#888;margin-top:6px;">手順・ランキングなど</p>
            </div>
          </div>
          <div class="ls-note">💡 「順番が大事かどうか」で ul / ol を使い分けよう！</div>`
    },
    {
      title: 'li タグで各項目を書く',
      html: `
          <p>ul と ol の中に li タグを入れて各項目を書く。</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;ul&gt;</span>
  <span style="color:#a6e3a1;">&lt;li&gt;</span>りんご<span style="color:#a6e3a1;">&lt;/li&gt;</span>
  <span style="color:#a6e3a1;">&lt;li&gt;</span>バナナ<span style="color:#a6e3a1;">&lt;/li&gt;</span>
<span style="color:#89b4fa;">&lt;/ul&gt;</span>
          </div>
          <div class="ls-warn">⚠️ ul・ol の直接の子要素は li だけにしよう！</div>`
    },
    {
      title: 'リストの中にリストを入れる',
      html: `
          <p>li の中に ul や ol を入れると「入れ子リスト」が作れる。</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;ul&gt;</span>
  <span style="color:#a6e3a1;">&lt;li&gt;</span>果物
    <span style="color:#89b4fa;">&lt;ul&gt;</span>
      <span style="color:#a6e3a1;">&lt;li&gt;</span>りんご<span style="color:#a6e3a1;">&lt;/li&gt;</span>
    <span style="color:#89b4fa;">&lt;/ul&gt;</span>
  <span style="color:#a6e3a1;">&lt;/li&gt;</span>
<span style="color:#89b4fa;">&lt;/ul&gt;</span>
          </div>
          <div class="ls-note">✅ 準備完了！リストを書いてみよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 買い物リスト＆手順書を作ろう',
    taskDesc: '指定の項目を ul と ol に書き分けよう！',
    useTags: ['h2', 'ul', 'ol', 'li'],
    requirements: [
      { tag: 'h2', text: '買い物リスト',    pts: 15 },
      { tag: 'li', text: '牛乳',  parent: 'ul', pts: 25 },
      { tag: 'li', text: '卵',    parent: 'ul', pts: 20 },
      { tag: 'h2', text: 'カレーの作り方', nth: 2, pts: 15 },
      { tag: 'li', text: '野菜を切る', parent: 'ol', pts: 25 },
    ],
    hint: '買い物リスト → ul（順序なし）\nカレーの作り方 → ol（順序あり）\nli は ul か ol の中に入れよう。',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
</head>
<body>

  <!-- h2 に「買い物リスト」と書こう -->
  <ul>
    <!-- li に「牛乳」と「卵」を書こう -->

  </ul>

  <!-- 2つ目の h2 に「カレーの作り方」と書こう -->
  <ol>
    <!-- li に「野菜を切る」などの手順を書こう -->

  </ol>

</body>
</html>`
  }
};
