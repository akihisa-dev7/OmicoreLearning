/* ── Lesson 08: ポジション ── */
const LESSON_08 = {
  id: 'position', label: '配置', icon: '📌',
  slides: [
    {
      title: 'position プロパティとは？',
      html: `
          <p><strong>position</strong> プロパティで要素の配置方法を指定できる。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #6b7280;">
              <strong style="color:#6b7280;">static</strong>（デフォルト）：通常の流れで配置。top/left 等は無効。
            </div>
            <div class="ls-list-item" style="border-left:4px solid #1d4ed8;">
              <strong style="color:#1d4ed8;">relative</strong>：通常位置を基準に、top/left 等でズラせる。
            </div>
            <div class="ls-list-item" style="border-left:4px solid #be185d;">
              <strong style="color:#be185d;">absolute</strong>：親要素（position あり）を基準に自由配置。通常の流れから外れる。
            </div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;">
              <strong style="color:#15803d;">fixed</strong>：ブラウザ画面を基準に固定。スクロールしても動かない。
            </div>
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;">
              <strong style="color:#7c3aed;">sticky</strong>：スクロールしながら、指定位置で固定になる。
            </div>
          </div>
          <div class="ls-note">💡 absolute を使うときは、親に position: relative を設定するのがポイント！</div>`
    },
    {
      title: 'relative と absolute の組み合わせ',
      html: `
          <p>よく使うパターン：親に <strong>relative</strong>、子に <strong>absolute</strong> を当てる。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">.parent</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">position</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">relative</span><span style="color:#cdd6f4;">;</span>  <span style="color:#6c7086;">/* 基準点になる */</span>
  <span style="color:#fab387;">width</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">200px</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">height</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">120px</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>

<span style="color:#f9a8d4;">.badge</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">position</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">absolute</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">top</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">8px</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">right</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">8px</span><span style="color:#cdd6f4;">;</span>   <span style="color:#6c7086;">/* 親の右上に配置 */</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-demo" style="padding:12px;">
            <div style="position:relative;width:160px;height:80px;background:#dbeafe;border-radius:8px;border:2px solid #93c5fd;">
              <div style="padding:8px;font-size:0.8rem;color:#1d4ed8;">カードコンテンツ</div>
              <div style="position:absolute;top:6px;right:6px;background:#f5576c;color:white;border-radius:20px;padding:2px 8px;font-size:0.7rem;font-weight:bold;">NEW</div>
            </div>
          </div>`
    },
    {
      title: 'z-index で重なり順を制御',
      html: `
          <p><strong>z-index</strong> は要素の重なり順を指定する（大きい数ほど手前）。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">.modal</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">position</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">fixed</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">top</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">0</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">left</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">0</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">width</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">100%</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">height</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">100%</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">z-index</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">100</span><span style="color:#cdd6f4;">;</span>  <span style="color:#6c7086;">/* 一番手前に */</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-note">✅ position が static 以外のときだけ z-index が有効！演習でバッジを右上に配置してみよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 右上にバッジが付いたカードを作ろう',
    taskDesc: '.card に relative、.badge に absolute を設定して右上に配置しよう！',
    useTags: ['position: relative', 'position: absolute', 'top', 'right'],
    requirements: [
      { selector: '.card',  property: 'position', value: 'relative', pts: 30 },
      { selector: '.badge', property: 'position', value: 'absolute', pts: 30 },
      { selector: '.badge', property: 'top',                          pts: 20 },
      { selector: '.badge', property: 'right',                        pts: 20 },
    ],
    hint: '.card {\n  position: relative;\n  padding: 20px;\n  border: 2px solid #ccc;\n  border-radius: 12px;\n}\n.badge {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n}\nのように書こう！',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <style>
    body { padding: 40px; font-family: sans-serif; }

    /* .card を relative にしよう */
    .card {
      width: 280px;
      padding: 20px;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      /* position を relative に設定しよう */
    }

    /* .badge を absolute で右上に配置しよう */
    .badge {
      background: #f5576c;
      color: white;
      font-size: 0.75rem;
      font-weight: bold;
      padding: 4px 10px;
      border-radius: 20px;
      /* position を absolute に設定しよう */
      /* top と right で右上の位置を決めよう */
    }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">NEW</span>
    <h2>商品タイトル</h2>
    <p>これはカードコンポーネントです。右上に NEW バッジを absolute で配置しよう！</p>
  </div>
</body>
</html>`
  }
};
