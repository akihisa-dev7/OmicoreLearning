/* ── Lesson 02: ボックスモデル ── */
const LESSON_02 = {
  id: 'boxmodel', label: 'ボックス', icon: '📦',
  slides: [
    {
      title: 'ボックスモデルとは？',
      html: `
          <p>HTML の全要素は <strong>ボックス（箱）</strong> として扱われる。ボックスは 4 層の構造を持つ。</p>
          <div style="display:flex;align-items:center;gap:20px;margin:12px 0;">
            <div style="display:flex;justify-content:center;flex:1;">
              <div style="background:#fde68a;padding:12px;border-radius:6px;font-size:0.75rem;text-align:center;font-weight:700;color:#92400e;">
                <div style="background:#86efac;padding:10px;border-radius:4px;border:2px dashed #15803d;">
                  <div style="background:#93c5fd;padding:8px;border-radius:3px;border:2px dashed #1d4ed8;">
                    <div style="background:#fca5a5;padding:6px;border-radius:2px;font-size:0.8rem;color:#7f1d1d;">content</div>
                    <div style="color:#1e3a8a;font-size:0.65rem;margin-top:2px;">padding</div>
                  </div>
                  <div style="color:#14532d;font-size:0.65rem;margin-top:2px;">border</div>
                </div>
                <div style="font-size:0.65rem;margin-top:2px;">margin</div>
              </div>
            </div>
            <div style="flex:1.5;">
              <div class="ls-list">
                <div class="ls-list-item" style="border-left:4px solid #dc2626;"><strong style="color:#dc2626;">content</strong>：テキストや画像など実際の内容</div>
                <div class="ls-list-item" style="border-left:4px solid #1d4ed8;"><strong style="color:#1d4ed8;">padding</strong>：コンテンツの<strong>内側</strong>の余白</div>
                <div class="ls-list-item" style="border-left:4px solid #15803d;"><strong style="color:#15803d;">border</strong>：境界線（枠線）</div>
                <div class="ls-list-item" style="border-left:4px solid #b45309;"><strong style="color:#b45309;">margin</strong>：要素の<strong>外側</strong>の余白</div>
              </div>
            </div>
          </div>
          <div class="ls-note">💡 padding は「内側の詰め物」、margin は「他の要素との距離」！</div>`
    },
    {
      title: 'padding と margin の使い方',
      html: `
          <p>上下左右を個別に、または一括で指定できる。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">.box</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">padding</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">20px</span><span style="color:#cdd6f4;">;</span>            <span style="color:#6c7086;">/* 全方向 20px */</span>
  <span style="color:#fab387;">padding</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">10px 20px</span><span style="color:#cdd6f4;">;</span>      <span style="color:#6c7086;">/* 上下 10px, 左右 20px */</span>
  <span style="color:#fab387;">padding-top</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">8px</span><span style="color:#cdd6f4;">;</span>        <span style="color:#6c7086;">/* 上だけ */</span>
  <span style="color:#fab387;">margin</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">16px auto</span><span style="color:#cdd6f4;">;</span>     <span style="color:#6c7086;">/* 上下 16px, 左右 auto(中央) */</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#dbeafe;text-align:center;">
              <strong style="color:#1d4ed8;">padding あり</strong>
              <div style="background:#93c5fd;margin-top:8px;padding:16px;border-radius:6px;font-size:0.85rem;">内側に<br>余白あり</div>
            </div>
            <div class="ls-col" style="background:#fce7f3;text-align:center;">
              <strong style="color:#be185d;">padding なし</strong>
              <div style="background:#f9a8d4;margin-top:8px;padding:0;border-radius:6px;font-size:0.85rem;">余白なし</div>
            </div>
          </div>`
    },
    {
      title: 'border の使い方',
      html: `
          <p><strong>border</strong> は 3 つの値をまとめて指定するのが一般的。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">.box</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">border</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">2px solid #333</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#6c7086;">/*        太さ  スタイル  色 */</span>

  <span style="color:#fab387;">border-radius</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">8px</span><span style="color:#cdd6f4;">;</span>  <span style="color:#6c7086;">/* 角を丸くする */</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-demo">
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <div style="padding:10px 16px;border:2px solid #333;border-radius:0;">solid</div>
              <div style="padding:10px 16px;border:2px dashed #be185d;border-radius:0;">dashed</div>
              <div style="padding:10px 16px;border:2px dotted #1d4ed8;border-radius:0;">dotted</div>
              <div style="padding:10px 16px;border:2px solid #15803d;border-radius:12px;">radius: 12px</div>
            </div>
          </div>
          <div class="ls-note">✅ padding, margin, border の 3 セットがボックスモデルの基本！演習で確認しよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 カードコンポーネントをスタイリングしよう',
    taskDesc: '.card に padding・margin・border を設定しよう！',
    useTags: ['padding', 'margin', 'border', 'border-radius'],
    requirements: [
      { selector: '.card', property: 'padding',       pts: 25 },
      { selector: '.card', property: 'margin',        pts: 20 },
      { selector: '.card', property: 'border',        pts: 25 },
      { selector: '.card', property: 'border-radius', pts: 30 },
    ],
    hint: '.card {\n  padding: 20px;\n  margin: 16px;\n  border: 2px solid #ccc;\n  border-radius: 12px;\n}\nのように書こう！',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <style>
    /* .card にスタイルを当てよう */
    .card {
      /* padding を設定しよう（例: 20px） */

      /* margin を設定しよう（例: 16px） */

      /* border を設定しよう（例: 2px solid #ccc） */

      /* border-radius を設定しよう（例: 12px） */
    }
  </style>
</head>
<body>
  <div class="card">
    <h2>カードタイトル</h2>
    <p>これはカードコンポーネントです。padding・margin・border を設定してみよう！</p>
  </div>
  <div class="card">
    <h2>2枚目のカード</h2>
    <p>margin でカード間のスペースも確認できるよ。</p>
  </div>
</body>
</html>`
  }
};
