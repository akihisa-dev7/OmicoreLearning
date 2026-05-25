/* ── Lesson 08: フォーム ── */
const LESSON_08 = {
  id: 'form', label: 'フォーム', icon: '📋',
  slides: [
    {
      title: 'form タグ = 入力フォームの全体を包む箱',
      html: `
          <p><strong>form</strong> タグはユーザーが入力した情報をまとめて送るための容器。<br>
          ログイン画面・検索窓・お問い合わせなど、あらゆる入力欄の土台になる。</p>
          <div class="ls-code">
<span style="color:#89b4fa;">&lt;form</span> <span style="color:#a6e3a1;">action</span>="/send" <span style="color:#a6e3a1;">method</span>="post"<span style="color:#89b4fa;">&gt;</span>
  <span style="color:#cdd6f4;">&lt;!-- input・button などを中に入れる --&gt;</span>
<span style="color:#89b4fa;">&lt;/form&gt;</span>
          </div>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #1d4ed8;"><strong>action</strong>：送信先のURL</div>
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;"><strong>method</strong>："get"（URLに付く）か "post"（URLに付かない）</div>
          </div>
          <div class="ls-note">💡 JavaScript を使えば action なしでブラウザ内だけで処理もできる！</div>`
    },
    {
      title: 'input = 入力欄の万能タグ',
      html: `
          <p><strong>input</strong> タグは <strong>type</strong> 属性で種類が変わる。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #1d4ed8;"><code style="background:#1e1e38;color:#89b4fa;padding:1px 6px;border-radius:4px;">type="text"</code>　テキスト入力欄</div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;"><code style="background:#1e1e38;color:#89b4fa;padding:1px 6px;border-radius:4px;">type="email"</code>　メールアドレス入力</div>
            <div class="ls-list-item" style="border-left:4px solid #f97316;"><code style="background:#1e1e38;color:#89b4fa;padding:1px 6px;border-radius:4px;">type="password"</code>　パスワード（文字が隠れる）</div>
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;"><code style="background:#1e1e38;color:#89b4fa;padding:1px 6px;border-radius:4px;">type="checkbox"</code>　チェックボックス</div>
          </div>
          <div class="ls-code" style="font-size:0.8rem;">
&lt;input type="text"     name="username" placeholder="名前"&gt;
&lt;input type="email"    name="email"    placeholder="メール"&gt;
&lt;input type="password" name="pass"     placeholder="パスワード"&gt;
          </div>
          <div class="ls-note">💡 <strong>name</strong> 属性がデータを送るときのキー名。JS でも <code style="background:#1e1e38;color:#89b4fa;padding:1px 6px;border-radius:4px;">input.name</code> で取得できる。</div>`
    },
    {
      title: 'label / textarea / select / button',
      html: `
          <p>フォームで使う主要なタグをまとめて確認。</p>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:4px solid #1d4ed8;"><strong>label</strong>：入力欄の説明ラベル。for 属性で input と紐付け</div>
            <div class="ls-list-item" style="border-left:4px solid #f97316;"><strong>textarea</strong>：複数行のテキスト入力</div>
            <div class="ls-list-item" style="border-left:4px solid #15803d;"><strong>select / option</strong>：ドロップダウンの選択肢</div>
            <div class="ls-list-item" style="border-left:4px solid #7c3aed;"><strong>button</strong>：ボタン。type="submit" でフォーム送信</div>
          </div>
          <div class="ls-code" style="font-size:0.78rem;">
<span style="color:#89b4fa;">&lt;label</span> for="name"<span style="color:#89b4fa;">&gt;</span>名前<span style="color:#89b4fa;">&lt;/label&gt;</span>
<span style="color:#89b4fa;">&lt;input</span> id="name" type="text"<span style="color:#89b4fa;">&gt;</span>
<span style="color:#89b4fa;">&lt;textarea</span> name="message"<span style="color:#89b4fa;">&gt;&lt;/textarea&gt;</span>
<span style="color:#89b4fa;">&lt;button</span> type="submit"<span style="color:#89b4fa;">&gt;</span>送信<span style="color:#89b4fa;">&lt;/button&gt;</span>
          </div>
          <div class="ls-note">✅ フォームは JS で最もよく操作する要素！演習で書いてみよう。</div>`
    }
  ],
  challenge: {
    taskTitle: '🎯 お問い合わせフォームを作ろう',
    taskDesc: '指定の input・button を正しい type で書こう！',
    useTags: ['form', 'label', 'input', 'textarea', 'button'],
    requirements: [
      { tag: 'h1',     text: 'お問い合わせ',                              pts: 15 },
      { tag: 'form',                                                        pts: 15 },
      { tag: 'input',  attr: 'type', attrValue: 'text',  parent: 'form',  pts: 20 },
      { tag: 'input',  attr: 'name', attrValue: 'name',  parent: 'form',  pts: 15 },
      { tag: 'input',  attr: 'type', attrValue: 'email', parent: 'form',  pts: 20 },
      { tag: 'button', attr: 'type', attrValue: 'submit', parent: 'form', pts: 15 },
    ],
    hint: 'form の中に input と button を入れよう。\n<input type="text" name="name"> で名前欄。\n<input type="email"> でメール欄。\n<button type="submit">送信</button> で送信ボタン。',
    starter: `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
</head>
<body>

  <!-- h1 に「お問い合わせ」と書こう -->
  <h1></h1>

  <form>
    <!-- type="text"  name="name"  の input を書こう -->

    <!-- type="email" の input を書こう -->

    <!-- type="submit" の button に「送信」と書こう -->

  </form>

</body>
</html>`
  }
};
