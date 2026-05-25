/* ── Lesson 03: 背景 ── */
const LESSON_03 = {
  id: 'background', label: '背景', icon: '🖼️',
  slides: [
    {
      title: 'background-color で背景色を変える',
      html: `
          <p><strong>background-color</strong> プロパティで要素の背景色を設定できる。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">body</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">background-color</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">#f0f2ff</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>

<span style="color:#f9a8d4;">.box</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">background-color</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">coral</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-demo">
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <div style="background-color:#dbeafe;padding:10px 16px;border-radius:6px;font-size:0.85rem;">#dbeafe</div>
              <div style="background-color:coral;padding:10px 16px;border-radius:6px;font-size:0.85rem;color:white;">coral</div>
              <div style="background-color:#fce7f3;padding:10px 16px;border-radius:6px;font-size:0.85rem;">#fce7f3</div>
              <div style="background-color:#1e1e2e;padding:10px 16px;border-radius:6px;font-size:0.85rem;color:#cdd6f4;">#1e1e2e</div>
            </div>
          </div>
          <div class="ls-note">💡 background-color は省略して background と書いても動くことが多いよ！</div>`
    },
    {
      title: 'グラデーション背景',
      html: `
          <p><strong>linear-gradient()</strong> でグラデーション背景が作れる。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">.hero</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">background</span><span style="color:#cdd6f4;">:</span>
    <span style="color:#a6e3a1;">linear-gradient(135deg, #f093fb, #f5576c)</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-demo">
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <div style="background:linear-gradient(135deg,#f093fb,#f5576c);padding:12px 20px;border-radius:8px;color:white;font-size:0.85rem;font-weight:700;">ピンク→赤</div>
              <div style="background:linear-gradient(135deg,#667eea,#764ba2);padding:12px 20px;border-radius:8px;color:white;font-size:0.85rem;font-weight:700;">紫→濃紫</div>
              <div style="background:linear-gradient(135deg,#43e97b,#38f9d7);padding:12px 20px;border-radius:8px;color:#0a2e1a;font-size:0.85rem;font-weight:700;">緑→シアン</div>
            </div>
          </div>
          <div class="ls-list" style="margin-top:8px;">
            <div class="ls-list-item" style="border-left:4px solid #be185d;"><strong>135deg</strong>：グラデーションの角度（0=上から、90=左から）</div>
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;">色を 2 つ以上カンマで区切って指定</div>
          </div>`
    },
    {
      title: 'width と height も一緒に覚えよう',
      html: `
          <p>要素のサイズは <strong>width</strong>（幅）と <strong>height</strong>（高さ）で設定する。</p>
          <div class="ls-code">
<span style="color:#f9a8d4;">.box</span> <span style="color:#cdd6f4;">{</span>
  <span style="color:#fab387;">width</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">200px</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">height</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">100px</span><span style="color:#cdd6f4;">;</span>
  <span style="color:#fab387;">background-color</span><span style="color:#cdd6f4;">:</span> <span style="color:#a6e3a1;">skyblue</span><span style="color:#cdd6f4;">;</span>
<span style="color:#cdd6f4;">}</span>
          </div>
          <div class="ls-demo" style="padding:12px;">
            <div style="width:200px;height:60px;background:skyblue;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:0.82rem;color:#0c4a6e;">200px × 60px</div>
          </div>
          <div class="ls-note">✅ 背景はデザインの土台！演習でカラフルなページを作ってみよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 背景色でページをカラフルにしよう',
    taskDesc: 'body と .box に背景色を指定して、さらに .hero にグラデーションを設定しよう！',
    useTags: ['background-color', 'background', 'linear-gradient'],
    requirements: [
      { selector: 'body',  property: 'background-color', pts: 25 },
      { selector: '.box',  property: 'background-color', pts: 30 },
      { selector: '.hero', property: 'background',       pts: 25 },
      { selector: '.box',  property: 'padding',          pts: 20 },
    ],
    hint: 'body { background-color: #f0f2ff; }\n.box { background-color: coral; padding: 20px; }\n.hero { background: linear-gradient(135deg, #f093fb, #f5576c); }\nのように書こう！',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <style>
    /* body の背景色を設定しよう */
    body {

    }

    /* .hero にグラデーション背景を設定しよう */
    .hero {
      padding: 30px;
      color: white;
      text-align: center;
    }

    /* .box に背景色と padding を設定しよう */
    .box {

    }
  </style>
</head>
<body>
  <div class="hero">
    <h1>ヒーローセクション</h1>
    <p>グラデーション背景が映えるよ！</p>
  </div>
  <div class="box">
    <h2>コンテンツエリア</h2>
    <p>背景色でコンテンツを目立たせよう。</p>
  </div>
</body>
</html>`
  }
};
