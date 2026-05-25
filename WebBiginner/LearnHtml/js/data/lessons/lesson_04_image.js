/* ── Lesson 04: 画像 ── */
const LESSON_04 = {
  id: 'image', label: '画像', icon: '🖼️',
  slides: [
    {
      title: 'img タグ = 画像を表示する',
      html: `
          <p>img タグで画像を表示できる。<strong>終了タグが不要</strong>な特別なタグ！</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;img</span>
  <span style="color:#a6e3a1;">src</span>="https://picsum.photos/300/150"
  <span style="color:#a6e3a1;">alt</span>="ランダムな写真"
<span style="color:#89b4fa;">&gt;</span>
          </div>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #dc2626;"><strong>src</strong>：画像のURL</div>
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;"><strong>alt</strong>：画像が読み込めないときのテキスト</div>
          </div>
          <div class="ls-warn">⚠️ &lt;/img&gt; は書かない！img は自己完結タグ。</div>`
    },
    {
      title: 'alt 属性はなぜ必要？',
      html: `
          <p>alt（代替テキスト）は 2 つの理由でとても大切！</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;">🦯 <strong>アクセシビリティ</strong>：音声でページを聞くとき画像の説明になる</div>
            <div class="ls-list-item" style="border-left:4px solid #1d4ed8;">📡 <strong>通信エラー時</strong>：画像が読めなくても内容が伝わる</div>
          </div>
          <div class="ls-code">
&lt;img src="cat.jpg" <span style="color:#a6e3a1;">alt="茶色の猫が眠っている写真"</span>&gt;
          </div>
          <div class="ls-note">💡 「この画像を見ていない人に説明するとしたら？」で書こう！</div>`
    },
    {
      title: 'サイズを指定する',
      html: `
          <p>width と height 属性でサイズを指定できる。</p>
          <div class="ls-code">
&lt;img src="photo.jpg" alt="写真" <span style="color:#a6e3a1;">width="300"</span>&gt;
          </div>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #15803d;">数字だけで OK（px は不要）</div>
            <div class="ls-list-item" style="border-left:4px solid #f97316;">幅だけ指定すると縦横比が自動で保たれる</div>
          </div>
          <div class="ls-note">✅ 準備完了！画像を書いてみよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 画像ギャラリーページを作ろう',
    taskDesc: '指定の URL と alt テキストを使って画像を表示しよう！',
    useTags: ['h1', 'h2', 'p', 'img'],
    requirements: [
      { tag: 'h1',  text: '写真ギャラリー',                                              pts: 15 },
      { tag: 'h2',  text: '森の風景',                                                     pts: 20 },
      { tag: 'img', attr: 'src', attrValue: 'https://picsum.photos/seed/forest/300/200', pts: 35 },
      { tag: 'img', attr: 'alt', attrValue: '緑豊かな森',                                pts: 30 },
    ],
    hint: 'img タグは閉じタグ不要！\n<img src="https://picsum.photos/seed/forest/300/200" alt="緑豊かな森">\nURL と alt は完全一致で書こう。',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
</head>
<body>

  <!-- h1 に「写真ギャラリー」と書こう -->

  <!-- h2 に「森の風景」と書こう -->
  <!-- img の src に「https://picsum.photos/seed/forest/300/200」を書こう -->
  <!-- img の alt に「緑豊かな森」を書こう -->

</body>
</html>`
  }
};
