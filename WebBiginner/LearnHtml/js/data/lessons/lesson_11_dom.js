/* ── Lesson 11: DOM ツリー構造 ── */
const LESSON_11 = {
  id: 'dom', label: 'DOMツリー', icon: '🌲',
  slides: [
    {
      title: 'DOM とは？ = HTMLをツリーで表した地図',
      html: `
          <p>ブラウザは HTML を読み込むと <strong>DOM（Document Object Model）</strong> というツリー構造に変換する。<br>
          JavaScript はこの DOM を使って要素を操作する。</p>
          <div class="ls-preview-box" style="font-size:0.8rem;font-family:monospace;line-height:1.8;">
            <div style="color:#7c3aed;font-weight:700;">document</div>
            <div style="padding-left:20px;color:#1d4ed8;">└─ &lt;html&gt;</div>
            <div style="padding-left:40px;color:#15803d;">├─ &lt;head&gt;</div>
            <div style="padding-left:60px;color:#888;">│   └─ &lt;title&gt; "マイサイト"</div>
            <div style="padding-left:40px;color:#15803d;">└─ &lt;body&gt;</div>
            <div style="padding-left:60px;color:#f97316;">    ├─ &lt;h1&gt; "タイトル"</div>
            <div style="padding-left:60px;color:#f97316;">    └─ &lt;p&gt; "本文"</div>
          </div>
          <div class="ls-note">💡 JSで <code style="background:#1e1e38;color:#89b4fa;padding:1px 6px;border-radius:4px;">document.querySelector("h1")</code> と書くと h1 の「枝」を取れる！</div>`
    },
    {
      title: '親・子・兄弟の関係',
      html: `
          <p>DOM の要素はすべて「家族関係」で繋がっている。</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:#ede9fe;">
              <strong style="color:#7c3aed;">HTML</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.78rem;">
<span style="color:#89b4fa;">&lt;ul&gt;</span>          <span style="color:#6c7086;">← 親</span>
  <span style="color:#a6e3a1;">&lt;li&gt;</span>ホーム<span style="color:#a6e3a1;">&lt;/li&gt;</span>  <span style="color:#6c7086;">← 子・兄</span>
  <span style="color:#a6e3a1;">&lt;li&gt;</span>About<span style="color:#a6e3a1;">&lt;/li&gt;</span>   <span style="color:#6c7086;">← 子・弟</span>
<span style="color:#89b4fa;">&lt;/ul&gt;</span></div>
            </div>
            <div class="ls-col" style="background:#dbeafe;">
              <strong style="color:#1d4ed8;">JavaScript で取得</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.76rem;">
<span style="color:#fab387;">const</span> ul = document
  .<span style="color:#89b4fa;">querySelector</span>(<span style="color:#a6e3a1;">"ul"</span>);

ul.<span style="color:#fab387;">children</span>    <span style="color:#6c7086;">// 子要素全部</span>
ul.<span style="color:#fab387;">parentElement</span> <span style="color:#6c7086;">// 親要素</span></div>
            </div>
          </div>
          <div class="ls-note">💡 HTML を入れ子で書く = DOM のツリーを設計することでもある！</div>`
    },
    {
      title: 'JS で DOM を操作するイメージ',
      html: `
          <p>JS から DOM を通じてできることを覚えておこう。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;">📍 <strong>要素を取得</strong>：getElementById / querySelector</div>
            <div class="ls-list-item" style="border-left:4px solid #1d4ed8;">✏️ <strong>内容を変える</strong>：element.textContent = "新しい文字"</div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;">🎨 <strong>スタイルを変える</strong>：element.style.color = "red"</div>
            <div class="ls-list-item" style="border-left:4px solid #f97316;">➕ <strong>要素を追加</strong>：appendChild / insertAdjacentHTML</div>
            <div class="ls-list-item" style="border-left:4px solid #dc2626;">🗑️ <strong>要素を削除</strong>：element.remove()</div>
          </div>
          <div class="ls-note">✅ HTML の構造（親子関係・id・class）がわかれば JS での操作もスムーズ！演習で書いてみよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 ナビメニューのDOM構造を作ろう',
    taskDesc: '親・子・兄弟関係を意識してメニューを作ろう！id と class も忘れずに。',
    useTags: ['nav', 'ul', 'li', 'a'],
    requirements: [
      { tag: 'ul', attr: 'id',    attrValue: 'menu',      pts: 25 },
      { tag: 'li', attr: 'class', attrValue: 'menu-item', parent: 'ul', pts: 25 },
      { tag: 'li', text: 'ホーム',       parent: 'ul', pts: 25 },
      { tag: 'li', text: 'お問い合わせ', parent: 'ul', pts: 25 },
    ],
    hint: '<ul id="menu"> の中に <li class="menu-item"> を入れよう。\nli の中に「ホーム」「About」「お問い合わせ」を書こう。\nul が親、li が子、li どうしが兄弟の関係になる！',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
</head>
<body>

  <nav>
    <!-- ul に id="menu" を付けよう -->
    <ul>
      <!-- li に class="menu-item" を付けて「ホーム」と書こう -->

      <!-- li に class="menu-item" を付けて「About」と書こう -->

      <!-- li に class="menu-item" を付けて「お問い合わせ」と書こう -->

    </ul>
  </nav>

</body>
</html>`
  }
};
