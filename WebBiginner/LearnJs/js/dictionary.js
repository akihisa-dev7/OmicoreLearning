/* ── Term Dictionary ── */
const DICTIONARY = {

  /* ════ 基本概念 ════ */
  'コンソール': {
    title: 'コンソール（Console）とは？',
    body: `<p>コンソールとは、プログラムの<strong>出力結果やエラーを表示する画面（パネル）</strong>のこと。</p>
<p>ブラウザの「開発者ツール」の中にある。</p>
<div class="var-box">
  <strong>開き方（Chrome / Edge）：</strong><br>
  <code>F12</code> キー → 「Console」タブ<br>
  または右クリック → 「検証」→「Console」
</div>
<p>JavaScript で <code>console.log()</code> を使うと、ここに文字や数値が表示される。</p>
<div class="flow-box">
  <span>JS コード</span>
  <span>→</span>
  <span style="color:#fbbf24;"><code>console.log()</code></span>
  <span>→</span>
  <span>コンソールに表示</span>
</div>
<p style="margin-top:8px;font-size:0.82rem;color:#94a3b8;">このアプリでは「出力」欄がコンソールの代わりになっているよ！</p>`
  },

  'console.log': {
    title: 'console.log()',
    body: `<p>値をコンソールに出力する最も基本的なメソッド。デバッグや確認に使う。</p>
<pre>console.log("Hello");    // Hello
console.log(42);          // 42
console.log(1 + 2);       // 3
console.log(true);        // true</pre>
<div class="var-box">
  <strong>複数の値を一度に渡す：</strong><br>
  <code>console.log("x =", x, "y =", y);</code><br>
  スペース区切りで並べて表示してくれる
</div>`
  },

  'プログラム': {
    title: 'プログラムとは？',
    body: `<p>コンピュータへの<strong>命令を順番に書いたもの</strong>。上から1行ずつ実行される。</p>
<div class="flow-box">
  <span>1行目を実行</span>
  <span>→</span>
  <span>2行目を実行</span>
  <span>→</span>
  <span>3行目を実行</span>
  <span>→</span>
  <span>終了</span>
</div>
<pre>console.log("1番目");   // まず実行
console.log("2番目");   // 次に実行
console.log("3番目");   // 最後に実行</pre>
<p style="font-size:0.82rem;color:#94a3b8;">JavaScript はブラウザが読み取り、上から順番に命令を実行する。</p>`
  },

  '文字列 (String)': {
    title: '文字列（String）',
    body: `<p>文字・単語・文章など「テキスト」を表すデータ型。<strong>クォート（引用符）で囲む</strong>のがルール。</p>
<div class="arr-fig">
  <div class="arr-cell" style="min-width:36px;">H</div>
  <div class="arr-cell" style="min-width:36px;">e</div>
  <div class="arr-cell" style="min-width:36px;">l</div>
  <div class="arr-cell" style="min-width:36px;">l</div>
  <div class="arr-cell" style="min-width:36px;">o</div>
</div>
<pre>const s1 = "ダブルクォート";
const s2 = 'シングルクォート';
const s3 = \`バッククォート（テンプレート）\`;</pre>
<div class="var-box">
  <strong>文字列 + 文字列 → 結合：</strong><br>
  <code>"Hello" + " " + "World"</code> → <code>"Hello World"</code><br><br>
  <strong>文字列 + 数値 → 結合（数値が文字列になる）：</strong><br>
  <code>"点数: " + 90</code> → <code>"点数: 90"</code>
</div>`
  },

  '数値 (Number)': {
    title: '数値（Number）',
    body: `<p>整数・小数・負の数など、すべての数値を表すデータ型。クォートは不要。</p>
<pre>const a = 42;       // 整数
const b = 3.14;     // 小数
const c = -10;      // 負の数
const d = 1_000_000; // アンダースコアで区切れる（読みやすく）</pre>
<div class="var-box">
  <strong>算術演算子：</strong><br>
  <code>+</code> 加算 &nbsp; <code>-</code> 減算 &nbsp; <code>*</code> 乗算 &nbsp; <code>/</code> 除算 &nbsp; <code>%</code> 余り<br><br>
  <strong>よく使う数学メソッド：</strong><br>
  <code>Math.round(3.7)</code> → <code>4</code>（四捨五入）<br>
  <code>Math.max(1, 5, 3)</code> → <code>5</code>（最大値）<br>
  <code>Math.random()</code> → 0以上1未満のランダム値
</div>`
  },

  '真偽値 (Boolean)': {
    title: '真偽値（Boolean）',
    body: `<p><code>true</code>（真）か <code>false</code>（偽）の2値だけを持つデータ型。条件分岐の判定に使う。</p>
<pre>const isLoggedIn = true;
const hasError   = false;

// 比較演算の結果も Boolean
console.log(5 > 3);     // true
console.log(5 === 10);  // false</pre>
<div class="var-box">
  <strong>Falsy な値（false 扱い）：</strong><br>
  <code>false</code>, <code>0</code>, <code>""</code>（空文字）, <code>null</code>, <code>undefined</code>, <code>NaN</code><br><br>
  これ以外はすべて <strong>Truthy（true 扱い）</strong>
</div>`
  },

  'null と undefined': {
    title: 'null と undefined',
    body: `<p>どちらも「値がない」ことを表すが、意味が少し違う。</p>
<div class="var-box">
  <strong>undefined：</strong>宣言したが値を代入していない状態（自動でなる）<br><br>
  <code>let x;  // 何も入れていない</code><br>
  <code>console.log(x);  // undefined</code>
</div>
<div class="var-box" style="margin-top:8px;">
  <strong>null：</strong>「意図的に空にした」ことを示す（自分で設定する）<br><br>
  <code>let user = null;  // まだユーザーはいない</code><br>
  <code>user = { name: "Alice" };  // 後で代入</code>
</div>
<pre>console.log(typeof undefined);  // "undefined"
console.log(typeof null);        // "object"（歴史的なバグ）</pre>`
  },

  'NaN': {
    title: 'NaN（Not a Number）',
    body: `<p>「数値ではない」を表す特殊な値。数値演算が失敗したときに現れる。</p>
<pre>console.log("abc" * 2);     // NaN
console.log(0 / 0);          // NaN
console.log(parseInt("xyz")); // NaN</pre>
<div class="var-box">
  <strong>NaN のチェック方法：</strong><br>
  <code>isNaN(値)</code> で判定できる<br>
  <code>isNaN(NaN)</code> → <code>true</code><br><br>
  ⚠️ <code>NaN === NaN</code> は <code>false</code>！NaN は自分自身とも等しくない特殊な値。
</div>`
  },

  /* ════ 変数 ════ */
  '変数': {
    title: '変数（Variable）とは？',
    body: `<p>データを一時的に保存して、名前でアクセスするための「箱」のようなもの。</p>
<div class="var-box" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
  <div style="text-align:center;">
    <div style="font-size:1.5rem;">📦</div>
    <div style="font-size:0.75rem;color:#94a3b8;">変数名</div>
    <div style="font-size:0.8rem;color:#fbbf24;"><code>score</code></div>
  </div>
  <div style="font-size:1.2rem;">←</div>
  <div style="text-align:center;">
    <div style="font-size:1.5rem;">💾</div>
    <div style="font-size:0.75rem;color:#94a3b8;">中に入る値</div>
    <div style="font-size:0.8rem;color:#a6e3a1;"><code>100</code></div>
  </div>
</div>
<pre>const score = 100;    // 箱に 100 を入れる
console.log(score);   // 100（箱の中身を取り出す）</pre>
<div class="var-box">
  <strong>命名ルール：</strong><br>
  ✅ 英字・数字・_・$ が使える<br>
  ✅ 数字から始めてはいけない<br>
  ✅ 大文字・小文字は区別される（<code>name</code> ≠ <code>Name</code>）<br>
  ✅ キャメルケース推奨：<code>myAge</code>, <code>firstName</code>
</div>`
  },

  'let': {
    title: 'let — 変更できる変数',
    body: `<p>後から値を変更できる変数宣言。ブロックスコープ。</p>
<pre>let count = 0;
count = count + 1;   // 再代入OK
count++;             // 1 増やす省略形
console.log(count);  // 2</pre>
<div class="var-box">
  <strong>スコープ（有効範囲）：</strong><br>
  <code>{ }</code> の内側だけで有効。外からはアクセスできない。<br><br>
  <code>if (true) {</code><br>
  <code>&nbsp;&nbsp;let x = 10; // ここだけ有効</code><br>
  <code>}</code><br>
  <code>console.log(x); // エラー！</code>
</div>`
  },

  'const': {
    title: 'const — 変更できない変数',
    body: `<p>一度代入したら再代入できない変数宣言。基本的にこちらを使おう。</p>
<pre>const PI = 3.14;
// PI = 3;  // ← エラー！再代入は不可

const name = "Alice";
console.log(name);   // Alice</pre>
<div class="var-box">
  <strong>⚠️ 注意：</strong>オブジェクトや配列は const でも<strong>中身は変更できる</strong><br><br>
  <code>const user = { name: "Alice" };</code><br>
  <code>user.name = "Bob";  // OK（中身の変更）</code><br>
  <code>user = {};          // NG（再代入は不可）</code>
</div>`
  },

  'テンプレートリテラル': {
    title: 'テンプレートリテラル（Template Literal）',
    body: `<p>バッククォート（<code>\`\`</code>）で文字列を作り、<code>\${}</code> の中に変数や式を埋め込める。</p>
<pre>const name = "Alice";
const age  = 25;

// 昔のやり方（+で結合）
console.log("名前: " + name + ", 年齢: " + age);

// テンプレートリテラル（スッキリ！）
console.log(\`名前: \${name}, 年齢: \${age}\`);</pre>
<div class="var-box">
  <strong><code>\${}</code> の中には式も書ける：</strong><br>
  <code>\`合計: \${a + b}\`</code><br>
  <code>\`大文字: \${name.toUpperCase()}\`</code>
</div>`
  },

  /* ════ 演算子 ════ */
  '比較演算子': {
    title: '比較演算子',
    body: `<p>2つの値を比べて <code>true</code> か <code>false</code> を返す演算子。if 文の条件でよく使う。</p>
<pre>console.log(5 === 5);   // true  （厳密等価）
console.log(5 !== 3);   // true  （厳密不等価）
console.log(5 > 3);     // true  （大なり）
console.log(5 < 3);     // false （小なり）
console.log(5 >= 5);    // true  （以上）
console.log(5 <= 4);    // false （以下）</pre>
<div class="var-box">
  <strong>⚠️ == と === の違い：</strong><br>
  <code>==</code>  型を変換してから比較（曖昧）<br>
  <code>===</code> 型も値も一致するか確認（厳密・推奨）<br><br>
  <code>"5" == 5</code>  → <code>true</code>（型変換が起きる）<br>
  <code>"5" === 5</code> → <code>false</code>（型が違うので false）
</div>`
  },

  '論理演算子': {
    title: '論理演算子（&&, ||, !）',
    body: `<p>複数の条件を組み合わせるときに使う。</p>
<pre>const age = 20;
const hasId = true;

// &&（AND）：両方 true のとき true
console.log(age >= 18 && hasId);  // true

// ||（OR）：どちらか true のとき true
console.log(age < 18 || hasId);   // true

// !（NOT）：true/false を逆転
console.log(!hasId);              // false</pre>
<div class="var-box">
  <strong>覚え方：</strong><br>
  <code>&&</code> → 「かつ」（両方OKなら通す）<br>
  <code>||</code> → 「または」（どちらかOKなら通す）<br>
  <code>!</code>  → 「ではない」（反転）
</div>`
  },

  '三項演算子': {
    title: '三項演算子（条件 ? 真 : 偽）',
    body: `<p>if/else を1行で書ける省略構文。</p>
<pre>// if/else で書くと…
let label;
if (score >= 60) {
  label = "合格";
} else {
  label = "不合格";
}

// 三項演算子なら1行！
const label = score >= 60 ? "合格" : "不合格";</pre>
<div class="flow-box">
  <span>条件</span>
  <span style="color:#fbbf24;">?</span>
  <span>true のとき</span>
  <span style="color:#fbbf24;">:</span>
  <span>false のとき</span>
</div>`
  },

  /* ════ 制御フロー ════ */
  'if / else': {
    title: 'if / else — 条件分岐',
    body: `<p>条件が <code>true</code> のときだけ実行されるブロック。</p>
<pre>const score = 75;

if (score >= 90) {
  console.log("優秀");        // 90以上
} else if (score >= 60) {
  console.log("合格");        // 60以上90未満
} else {
  console.log("不合格");      // それ以外
}
// → "合格"</pre>
<div class="flow-box">
  <span>条件1?</span>
  <span>→ true → 実行1</span><br>
  <span>↓ false</span><br>
  <span>条件2?</span>
  <span>→ true → 実行2</span><br>
  <span>↓ false</span><br>
  <span>else → 実行3</span>
</div>`
  },

  'for ループ': {
    title: 'for ループ — 繰り返し',
    body: `<p>決まった回数だけ処理を繰り返す。</p>
<pre>for (let i = 0; i < 5; i++) {
  console.log(i);  // 0, 1, 2, 3, 4
}</pre>
<div class="var-box">
  <strong>3つの部分：</strong><br>
  <code>let i = 0</code> → 初期化（最初の値）<br>
  <code>i &lt; 5</code>   → 継続条件（false で終了）<br>
  <code>i++</code>       → 更新（1回ごとに実行）
</div>
<div class="flow-box">
  <span>初期化</span>
  <span>→ 条件?</span>
  <span>→ true → 処理</span>
  <span>→ 更新</span>
  <span>→ 条件? ...</span>
</div>`
  },

  'while': {
    title: 'while — 条件ループ',
    body: `<p>条件が <code>true</code> の間ずっと繰り返す。</p>
<pre>let n = 1;
while (n <= 3) {
  console.log(n);
  n++;          // ← 忘れると無限ループ！
}
// 1, 2, 3</pre>
<div class="var-box">
  ⚠️ ループが終わる条件を必ず作ること！<br>
  <code>n++</code> や <code>n = n + 1</code> を忘れると無限ループになり、ブラウザがフリーズする。
</div>`
  },

  'break と continue': {
    title: 'break と continue',
    body: `<p>ループの途中で動きを変える命令。</p>
<div class="var-box">
  <strong>break：</strong>ループを即座に終了する<br><br>
  <pre style="margin:4px 0;">for (let i = 0; i < 10; i++) {
  if (i === 3) break;
  console.log(i);  // 0, 1, 2
}</pre>
</div>
<div class="var-box" style="margin-top:8px;">
  <strong>continue：</strong>その回をスキップして次へ進む<br><br>
  <pre style="margin:4px 0;">for (let i = 0; i < 5; i++) {
  if (i === 2) continue;
  console.log(i);  // 0, 1, 3, 4
}</pre>
</div>`
  },

  /* ════ 関数 ════ */
  'なぜ関数を使うの？': {
    title: 'なぜ関数を使うの？— 関数の必要性',
    body: `<p>関数がない世界では、同じ処理を何度も書かなければならない。</p>
<pre>// 関数なし：同じコードの繰り返し 😫
console.log("Taro さん、こんにちは！");
console.log("Hanako さん、こんにちは！");
console.log("Jiro さん、こんにちは！");

// もし挨拶文を変えたい → 3か所全部直さないといけない</pre>
<pre>// 関数あり：1か所直せば全部変わる 😊
function greet(name) {
  console.log(name + " さん、こんにちは！");
}
greet("Taro");
greet("Hanako");
greet("Jiro");</pre>
<div class="var-box">
  <strong>関数を使う3つのメリット：</strong><br>
  1️⃣ <strong>再利用</strong>：同じ処理を何度でも呼び出せる<br>
  2️⃣ <strong>メンテナンス</strong>：修正が1か所で済む<br>
  3️⃣ <strong>読みやすさ</strong>：処理に名前がついて意図が伝わる
</div>`
  },

  '関数の構造': {
    title: '関数の構造 — 4つの部品',
    body: `<p>関数は4つの部品でできている。それぞれの役割を覚えよう。</p>
<div class="var-box" style="font-family:monospace;font-size:0.85rem;line-height:2;">
  <span style="color:#c792ea;">function</span> <span style="color:#82aaff;">add</span>(<span style="color:#f9a8d4;">a, b</span>) {<br>
  &nbsp;&nbsp;<span style="color:#c792ea;">return</span> <span style="color:#a6e3a1;">a + b</span>;<br>
  }
</div>
<div style="margin-top:10px;display:flex;flex-direction:column;gap:6px;font-size:0.82rem;">
  <div style="display:flex;align-items:center;gap:8px;">
    <span style="background:rgba(199,146,234,0.2);color:#c792ea;padding:2px 8px;border-radius:4px;font-family:monospace;flex-shrink:0;">function</span>
    <span>「関数を作る」という宣言キーワード</span>
  </div>
  <div style="display:flex;align-items:center;gap:8px;">
    <span style="background:rgba(130,170,255,0.2);color:#82aaff;padding:2px 8px;border-radius:4px;font-family:monospace;flex-shrink:0;">add</span>
    <span>関数名。呼び出すときに使う名前</span>
  </div>
  <div style="display:flex;align-items:center;gap:8px;">
    <span style="background:rgba(249,168,212,0.2);color:#f9a8d4;padding:2px 8px;border-radius:4px;font-family:monospace;flex-shrink:0;">a, b</span>
    <span>仮引数。呼び出し時に渡す値の受け皿（変数）</span>
  </div>
  <div style="display:flex;align-items:center;gap:8px;">
    <span style="background:rgba(166,227,161,0.2);color:#a6e3a1;padding:2px 8px;border-radius:4px;font-family:monospace;flex-shrink:0;">return a+b</span>
    <span>戻り値。関数の結果として外に返す値</span>
  </div>
</div>`
  },

  '引数（ひきすう）': {
    title: '引数（ひきすう）— 関数への材料',
    body: `<p>関数を<strong>呼び出すときに渡す値</strong>のこと。料理の「材料」に例えると分かりやすい。</p>
<div class="var-box">
  <strong>料理に例えると…</strong><br><br>
  📋 レシピ（関数の定義）：「〇〇を使って料理する」<br>
  🥕 材料（引数）：「具体的な食材を渡す」<br><br>
  <code>function cook(ingredient) { ... }</code>  ← レシピ<br>
  <code>cook("にんじん");</code>  ← 材料（引数）を渡す<br>
  <code>cook("たまねぎ");</code>  ← 違う材料で同じレシピ
</div>
<pre>function double(n) {   // n が仮引数（受け皿）
  return n * 2;
}

double(5);   // 5 が引数 → n に 5 が入る → 10 を返す
double(10);  // 10 が引数 → n に 10 が入る → 20 を返す</pre>
<div class="var-box">
  ⚠️ 引数の数が足りないと <code>undefined</code> になる：<br>
  <code>function add(a, b) { return a + b; }</code><br>
  <code>add(3);</code>  → <code>b</code> は <code>undefined</code> → <code>NaN</code>
</div>`
  },

  '仮引数とパラメーター': {
    title: '仮引数（かりひきすう）とパラメーター',
    body: `<p>関数を<strong>定義するときの受け皿</strong>になる変数のこと。パラメーターとも呼ぶ。</p>
<div class="var-box">
  <strong>仮引数 ＝ 空の箱</strong><br><br>
  関数が呼び出されるまで、中身は決まっていない。<br>
  呼び出されるたびに、渡された引数で中身が埋まる。
</div>
<pre>function greet(name) {    // name が仮引数（空の箱）
  console.log("Hello, " + name);
}

greet("Alice");  // 箱の中に "Alice" が入る
greet("Bob");    // 箱の中に "Bob" が入る（上書きではなく毎回新しい）</pre>
<div class="var-box">
  <strong>引数 vs 仮引数の違い：</strong><br>
  「仮引数」= 定義側（受け取る変数の名前）<br>
  「引数」= 呼び出し側（実際に渡す値）<br><br>
  <code>function add(<span style="color:#f9a8d4;">a, b</span>) { ... }</code>  ← <span style="color:#f9a8d4;">a, b</span> が仮引数<br>
  <code>add(<span style="color:#a6e3a1;">10, 20</span>);</code>  ← <span style="color:#a6e3a1;">10, 20</span> が引数
</div>`
  },

  '戻り値': {
    title: '戻り値（もどりち）— 関数の返答',
    body: `<p><code>return</code> で関数の外に返す値のこと。関数の「答え」にあたる。</p>
<div class="flow-box">
  <span>関数を呼び出す</span>
  <span>→</span>
  <span>処理を実行</span>
  <span>→</span>
  <span style="color:#fbbf24;">return で値を返す</span>
  <span>→</span>
  <span>呼び出し元で受け取る</span>
</div>
<pre>function add(a, b) {
  return a + b;     // ← 戻り値
}

const result = add(3, 7);   // result = 10 を受け取る
console.log(result);         // 10</pre>
<div class="var-box">
  <strong>return がないと？</strong><br>
  自動的に <code>undefined</code> が返る。<br><br>
  <code>function noReturn() { console.log("hello"); }</code><br>
  <code>const x = noReturn(); // x は undefined</code><br><br>
  <strong>return で関数を途中終了：</strong><br>
  <code>return</code> の後のコードは実行されない。<br>
  <code>if</code> と組み合わせて早期リターンにも使う。
</div>`
  },

  'console.log vs return': {
    title: 'console.log と return の違い',
    body: `<p>初心者が最もつまずくポイント！2つの違いをしっかり覚えよう。</p>
<div class="var-box">
  <strong>console.log → 「表示」するだけ。値は外に出ない。</strong><br><br>
  <pre style="margin:4px 0;">function showDouble(n) {
  console.log(n * 2);  // 画面には表示される
}
const x = showDouble(5);  // x には何も入らない
console.log(x);  // undefined ← 値が返ってきていない！</pre>
</div>
<div class="var-box" style="margin-top:8px;">
  <strong>return → 値を「返す」。変数で受け取れる。</strong><br><br>
  <pre style="margin:4px 0;">function getDouble(n) {
  return n * 2;  // 値を外に返す
}
const x = getDouble(5);  // x = 10
console.log(x);  // 10 ✅</pre>
</div>
<p style="font-size:0.82rem;color:#94a3b8;margin-top:8px;">
  「確認したい・表示したい」→ console.log<br>
  「結果を次の処理に使いたい」→ return
</p>`
  },

  '関数式': {
    title: '関数式（Function Expression）',
    body: `<p>関数を変数に代入する書き方。<code>function</code> 宣言と動きはほぼ同じ。</p>
<pre>// 関数宣言（function declaration）
function add(a, b) {
  return a + b;
}

// 関数式（function expression）
const add = function(a, b) {
  return a + b;
};

// どちらも同じように呼び出せる
console.log(add(3, 4)); // 7</pre>
<div class="var-box">
  <strong>関数宣言 vs 関数式の違い：</strong><br>
  関数宣言は定義前に呼び出せる（巻き上げ）<br>
  関数式は定義後しか呼び出せない<br><br>
  <code>hello(); // OK（宣言は巻き上げされる）</code><br>
  <code>function hello() { ... }</code><br><br>
  <code>hi(); // エラー！（式は巻き上げされない）</code><br>
  <code>const hi = function() { ... };</code>
</div>`
  },

  'デフォルト引数': {
    title: 'デフォルト引数 — 省略したときの初期値',
    body: `<p>引数が渡されなかったときに使われる<strong>デフォルト値</strong>を設定できる。</p>
<pre>// デフォルト引数なし
function greet(name) {
  console.log("Hello, " + name);
}
greet();  // "Hello, undefined" ← 困る

// デフォルト引数あり
function greet(name = "Guest") {
  console.log("Hello, " + name);
}
greet();          // "Hello, Guest"（省略時）
greet("Alice");   // "Hello, Alice"（渡した値が優先）</pre>
<div class="var-box">
  <strong>複数の引数にも設定できる：</strong><br>
  <code>function rect(w = 100, h = 50) { return w * h; }</code><br>
  <code>rect();       // 100 * 50 = 5000</code><br>
  <code>rect(200);    // 200 * 50 = 10000</code><br>
  <code>rect(200, 80); // 200 * 80 = 16000</code>
</div>`
  },

  'function': {
    title: 'function — 関数',
    body: `<p>処理に名前をつけてまとめ、何度でも呼び出せるようにするもの。</p>
<pre>// 定義（レシピを書く）
function greet(name) {
  return "Hello, " + name + "!";
}

// 呼び出し（レシピを使う）
console.log(greet("Alice")); // Hello, Alice!
console.log(greet("Bob"));   // Hello, Bob!</pre>
<div class="var-box">
  <strong>関数の構成：</strong><br>
  <code>function</code> キーワード<br>
  関数名（<code>greet</code>）<br>
  仮引数（<code>name</code>）← 呼び出し時に渡す値の受け皿<br>
  処理（<code>{ ... }</code>）<br>
  戻り値（<code>return</code>）← 省略すると <code>undefined</code>
</div>`
  },

  'return': {
    title: 'return — 戻り値を返す',
    body: `<p>関数から値を返す命令。<code>return</code> の後の処理は実行されない。</p>
<pre>function double(n) {
  return n * 2;
  console.log("ここは実行されない"); // 無視される
}

const result = double(5);
console.log(result); // 10</pre>
<div class="var-box">
  <strong>return がない場合：</strong><br>
  関数は自動的に <code>undefined</code> を返す。<br><br>
  <strong>早期リターン（よく使うテクニック）：</strong><br>
  <pre style="margin:4px 0;">function checkAge(age) {
  if (age < 0) return "無効";  // 早期終了
  return age >= 18 ? "大人" : "未成年";
}</pre>
</div>`
  },

  'アロー関数': {
    title: 'アロー関数（Arrow Function）',
    body: `<p><code>function</code> キーワードを使わない短い書き方。動きは基本的に同じ。</p>
<pre>// ① 通常の function
function double(n) {
  return n * 2;
}

// ② アロー関数（{ } と return あり）
const double = (n) => {
  return n * 2;
};

// ③ 1行なら return と { } を省略可
const double = (n) => n * 2;

// ④ 引数が1つなら ( ) も省略可
const double = n => n * 2;

console.log(double(5)); // 10</pre>
<div class="var-box">
  <strong>どれを使えばいい？</strong><br>
  最初は ① の <code>function</code> 形式で書こう。<br>
  慣れてきたら ③ や ④ を使うとスッキリ書ける。<br><br>
  <strong>forEach / map / filter との相性が抜群：</strong><br>
  <code>nums.map(n => n * 2)</code>
</div>`
  },

  '引数と仮引数': {
    title: '引数（ひきすう）と仮引数',
    body: `<p>関数に渡す値のこと。「引数」と「仮引数」は似ているが役割が違う。</p>
<div class="var-box">
  <strong>仮引数（パラメーター）：</strong>関数を定義するときの受け皿<br>
  <code>function greet(<u>name</u>) { ... }</code>  ← <code>name</code> が仮引数<br><br>
  <strong>引数（アーギュメント）：</strong>関数を呼び出すときに渡す実際の値<br>
  <code>greet(<u>"Alice"</u>);</code>  ← <code>"Alice"</code> が引数
</div>
<pre>function add(a, b) {   // a, b は仮引数
  return a + b;
}
add(10, 20);           // 10, 20 は引数（実引数）</pre>`
  },

  'コールバック関数': {
    title: 'コールバック関数（Callback）',
    body: `<p>別の関数に「引数として渡す関数」のこと。イベントや配列操作でよく使う。</p>
<pre>// forEach に渡す無名関数がコールバック
const nums = [1, 2, 3];
nums.forEach(function(n) {   // ← これがコールバック
  console.log(n);
});

// アロー関数でも同じ
nums.forEach(n => console.log(n));</pre>
<div class="var-box">
  <strong>よく使う場所：</strong><br>
  • <code>forEach</code> / <code>map</code> / <code>filter</code>（配列操作）<br>
  • <code>addEventListener</code>（イベント処理）<br>
  • <code>setTimeout</code>（一定時間後に実行）
</div>`
  },

  'スコープ': {
    title: 'スコープ（Scope）— 変数の有効範囲',
    body: `<p>変数が「どこから見えるか」の範囲のこと。</p>
<pre>const global = "どこからでも見える";

function test() {
  const local = "関数の中だけ";
  console.log(global); // OK
  console.log(local);  // OK
}

test();
console.log(global); // OK
console.log(local);  // エラー！外からは見えない</pre>
<div class="var-box">
  <strong>ブロックスコープ（let / const）：</strong><br>
  <code>{ }</code> の中だけで有効。<code>if</code>, <code>for</code>, <code>function</code> のブロックが対象。<br><br>
  <strong>var は使わない理由：</strong><br>
  <code>var</code> はブロックスコープを無視するため、バグの原因になりやすい。
</div>`
  },

  /* ════ 配列 ════ */
  '配列 (Array)': {
    title: '配列（Array）',
    body: `<p>複数の値を順番に並べて管理するデータ構造。</p>
<div class="arr-fig">
  <div class="arr-cell">0<br><small>apple</small></div>
  <div class="arr-cell">1<br><small>banana</small></div>
  <div class="arr-cell">2<br><small>cherry</small></div>
</div>
<pre>const fruits = ["apple", "banana", "cherry"];

console.log(fruits[0]);      // apple（0始まり）
console.log(fruits.length);  // 3（要素の数）

fruits.push("date");   // 末尾に追加
fruits.pop();          // 末尾を削除
fruits.unshift("!");   // 先頭に追加
fruits.shift();        // 先頭を削除</pre>
<div class="var-box">
  インデックスは <strong>0 から</strong> 始まる！<br>
  最後の要素は <code>fruits[fruits.length - 1]</code>
</div>`
  },

  'インデックス': {
    title: 'インデックス（Index）— 配列の番号',
    body: `<p>配列の各要素に割り振られた番号。<strong>0 から始まる</strong>のが重要なポイント。</p>
<div class="arr-fig">
  <div class="arr-cell"><small style="color:#94a3b8;">index</small><br>0</div>
  <div class="arr-cell"><small style="color:#94a3b8;">index</small><br>1</div>
  <div class="arr-cell"><small style="color:#94a3b8;">index</small><br>2</div>
</div>
<pre>const colors = ["red", "green", "blue"];
//                 0       1       2

console.log(colors[0]); // "red"
console.log(colors[1]); // "green"
console.log(colors[2]); // "blue"
console.log(colors[3]); // undefined（存在しない）</pre>
<div class="var-box">
  3つの要素がある配列のインデックスは 0, 1, 2 まで。<br>
  3 は存在しない → <code>undefined</code>
</div>`
  },

  'forEach': {
    title: 'forEach — 配列の全要素を処理',
    body: `<p>配列の各要素に対して、順番に処理を行うメソッド。</p>
<pre>const fruits = ["apple", "banana", "cherry"];

fruits.forEach(fruit => {
  console.log(fruit);
});
// apple
// banana
// cherry</pre>
<div class="var-box">
  <strong>引数は何でもOK（よく <code>item</code> や単数形を使う）：</strong><br>
  <code>fruits.forEach(fruit => ...)</code><br>
  <code>nums.forEach(n => ...)</code><br>
  <code>users.forEach(user => ...)</code><br><br>
  <strong>forEach は戻り値なし。</strong>変換して新しい配列を作るなら <code>map</code> を使う。
</div>`
  },

  'map': {
    title: 'map — 配列を変換する',
    body: `<p>配列の各要素を変換して、<strong>新しい配列</strong>を返すメソッド。</p>
<pre>const nums = [1, 2, 3, 4, 5];

// 全要素を2倍にした新しい配列を作る
const doubled = nums.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// 文字列に変換
const strs = nums.map(n => "No." + n);
console.log(strs); // ["No.1", "No.2", ...]</pre>
<div class="var-box">
  <strong>forEach との違い：</strong><br>
  <code>forEach</code> → ループするだけ、戻り値なし<br>
  <code>map</code> → 変換した<strong>新しい配列を返す</strong>
</div>`
  },

  'filter': {
    title: 'filter — 条件に合う要素だけ抽出',
    body: `<p>配列の中から条件に合う要素だけを集めた<strong>新しい配列</strong>を返す。</p>
<pre>const nums = [1, 2, 3, 4, 5, 6, 7, 8];

// 偶数だけ取り出す
const even = nums.filter(n => n % 2 === 0);
console.log(even); // [2, 4, 6, 8]

// 50点以上の点数だけ
const scores = [45, 72, 88, 31, 90];
const passed = scores.filter(s => s >= 50);
console.log(passed); // [72, 88, 90]</pre>
<div class="var-box">
  コールバック関数が <code>true</code> を返した要素だけが残る。
</div>`
  },

  /* ════ オブジェクト ════ */
  'オブジェクト (Object)': {
    title: 'オブジェクト（Object）',
    body: `<p>キー（名前）と値のペアで複数のデータをまとめる構造。現実のものをモデル化できる。</p>
<div class="obj-fig">
  <span class="obj-key">name</span>: <span class="obj-val">"Alice"</span><br>
  <span class="obj-key">age</span>:  <span class="obj-val">25</span><br>
  <span class="obj-key">isAdmin</span>: <span class="obj-val">false</span>
</div>
<pre>const user = { name: "Alice", age: 25 };

// ドット記法でアクセス
console.log(user.name);    // Alice

// ブラケット記法（変数キーにも使える）
console.log(user["age"]);  // 25

// 追加・変更
user.email = "alice@example.com";
user.age = 26;</pre>
<div class="var-box">
  <strong>キーに使える名前：</strong>文字列なら何でもOK<br>
  スペースや特殊文字を含む場合は <code>"key name"</code> とクォートで囲む
</div>`
  },

  /* ════ DOM ════ */
  'DOM': {
    title: 'DOM（Document Object Model）とは？',
    body: `<p>HTML をツリー構造で表したもの。JavaScript から操作できる。</p>
<div class="var-box">
<pre style="margin:0;font-size:0.75rem;">document
└── html
    ├── head
    │   └── title
    └── body
        ├── h1  ← "タイトル"
        └── p   ← "本文"</pre>
</div>
<p style="margin-top:8px;">JavaScript はこのツリーを通じて HTML を読み書きできる。</p>
<pre>// 要素を取得
const h1 = document.querySelector("h1");

// テキストを変更
h1.textContent = "新しいタイトル";

// スタイルを変更
h1.style.color = "red";</pre>
<div class="var-box">
  <strong>よく使う取得メソッド：</strong><br>
  <code>document.querySelector("セレクター")</code> → 1つ取得<br>
  <code>document.querySelectorAll("セレクター")</code> → 全部取得
</div>`
  },

  'querySelector': {
    title: 'document.querySelector()',
    body: `<p>CSS セレクターで HTML 要素を<strong>1つ</strong>取得するメソッド。</p>
<pre>// ID で取得（# を付ける）
const title = document.querySelector("#title");

// クラスで取得（. を付ける）
const btn = document.querySelector(".btn");

// タグ名で取得
const p = document.querySelector("p");

// 複合セレクター
const item = document.querySelector("ul li:first-child");</pre>
<div class="var-box">
  <strong>複数の要素を取得するには：</strong><br>
  <code>document.querySelectorAll(".item")</code><br>
  → NodeList（配列のようなもの）が返る。<code>forEach</code> でループできる。
</div>`
  },

  'textContent': {
    title: 'element.textContent',
    body: `<p>要素のテキスト内容を取得・変更するプロパティ。</p>
<pre>const el = document.querySelector("h1");

// 取得（現在のテキストを読む）
console.log(el.textContent);

// 変更（テキストを書き換える）
el.textContent = "新しいタイトル";</pre>
<div class="var-box">
  <strong>innerHTML との違い：</strong><br>
  <code>textContent</code> → HTML タグを<strong>文字列として</strong>扱う（安全）<br>
  <code>innerHTML</code>  → HTML として解釈・レンダリングする<br><br>
  ⚠️ ユーザーの入力を <code>innerHTML</code> に入れると XSS（スクリプト注入）の危険がある。<br>
  基本は <code>textContent</code> を使おう。
</div>`
  },

  'innerHTML': {
    title: 'element.innerHTML',
    body: `<p>要素の<strong>HTML ごと</strong>取得・変更するプロパティ。タグも解釈される。</p>
<pre>const box = document.querySelector("#box");

// 取得
console.log(box.innerHTML);
// → "&lt;strong&gt;太字&lt;/strong&gt;テキスト"

// 変更（HTMLタグが有効になる）
box.innerHTML = "&lt;strong&gt;太字&lt;/strong&gt;のテキスト";
box.innerHTML = "&lt;ul&gt;&lt;li&gt;項目1&lt;/li&gt;&lt;li&gt;項目2&lt;/li&gt;&lt;/ul&gt;";</pre>
<div class="var-box">
  ⚠️ <strong>注意：</strong>ユーザーが入力した文字列を直接 innerHTML に入れると、悪意あるスクリプトが実行される可能性がある（XSS攻撃）。<br>
  ユーザー入力には必ず <code>textContent</code> を使うこと。
</div>`
  },

  'element.style': {
    title: 'element.style — スタイルを変更',
    body: `<p>JavaScript から要素の CSS スタイルを直接変更できる。</p>
<pre>const el = document.querySelector("h1");

el.style.color       = "red";
el.style.fontSize    = "2rem";
el.style.background  = "#fbbf24";
el.style.display     = "none";   // 非表示
el.style.display     = "block";  // 表示</pre>
<div class="var-box">
  <strong>⚠️ プロパティ名はキャメルケース：</strong><br>
  CSS: <code>font-size</code> → JS: <code>fontSize</code><br>
  CSS: <code>background-color</code> → JS: <code>backgroundColor</code><br>
  CSS: <code>border-radius</code> → JS: <code>borderRadius</code>
</div>`
  },

  'addEventListener': {
    title: 'addEventListener() — イベント登録',
    body: `<p>要素にイベント（ユーザーの操作など）を監視させ、起きたときに処理を実行する。</p>
<pre>const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
  console.log("クリックされた！");
});</pre>
<div class="var-box">
  <strong>よく使うイベント名：</strong><br>
  <code>"click"</code>       → クリックしたとき<br>
  <code>"dblclick"</code>    → ダブルクリック<br>
  <code>"input"</code>       → テキスト入力中<br>
  <code>"change"</code>      → 値が確定したとき<br>
  <code>"mouseover"</code>   → マウスが要素に乗った<br>
  <code>"keydown"</code>     → キーを押した<br>
  <code>"submit"</code>      → フォーム送信
</div>`
  },

  'イベント (Event)': {
    title: 'イベント（Event）とは？',
    body: `<p>ユーザーの操作やブラウザの状態変化のこと。JavaScript はイベントに反応して処理を実行できる。</p>
<div class="var-box">
  <strong>イベントの流れ：</strong>
  <div class="flow-box" style="margin-top:6px;">
    <span>ユーザーがクリック</span>
    <span>→</span>
    <span>イベント発生</span>
    <span>→</span>
    <span>リスナーが反応</span>
    <span>→</span>
    <span>処理を実行</span>
  </div>
</div>
<pre>btn.addEventListener("click", (e) => {
  console.log(e.target);       // クリックされた要素
  console.log(e.type);         // "click"
  e.preventDefault();          // デフォルト動作をキャンセル
});</pre>
<div class="var-box">
  <code>e</code>（イベントオブジェクト）には<br>
  クリック位置・押されたキー・対象要素など詳細情報が入っている。
</div>`
  },

  'classList': {
    title: 'element.classList — クラス操作',
    body: `<p>要素の CSS クラスを追加・削除・切り替えるプロパティ。</p>
<pre>const el = document.querySelector(".box");

el.classList.add("active");          // 追加
el.classList.remove("active");       // 削除
el.classList.toggle("active");       // あれば削除、なければ追加
el.classList.contains("active");     // 持っているか確認（true/false）</pre>
<div class="var-box">
  <strong>よく使うパターン：</strong><br>
  ボタンクリックで <code>toggle</code> すると「開く・閉じる」が1行で実装できる。<br><br>
  <code>btn.addEventListener("click", () => {</code><br>
  <code>&nbsp;&nbsp;menu.classList.toggle("open");</code><br>
  <code>});</code>
</div>`
  },

  'typeof': {
    title: 'typeof — データ型を確認',
    body: `<p>変数や値の<strong>データ型を文字列で返す</strong>演算子。</p>
<pre>console.log(typeof "Hello");    // "string"
console.log(typeof 42);          // "number"
console.log(typeof true);        // "boolean"
console.log(typeof undefined);   // "undefined"
console.log(typeof null);        // "object"（注意！）
console.log(typeof []);          // "object"
console.log(typeof {});          // "object"
console.log(typeof function(){}); // "function"</pre>
<div class="var-box">
  ⚠️ <code>typeof null</code> は歴史的なバグで <code>"object"</code> を返す。<br>
  配列かどうかは <code>Array.isArray(値)</code> で確認しよう。
</div>`
  },

};

/* ── Modal functions ── */
function openTermModal(term) {
  const data = DICTIONARY[term];
  if (!data) return;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalBody').innerHTML = data.body;
  document.getElementById('termModal').classList.add('show');
}

function closeTermModal(e) {
  if (!e || e.target === document.getElementById('termModal') || e.currentTarget === document.querySelector('.modal-close')) {
    document.getElementById('termModal').classList.remove('show');
  }
}

function closeAnswerModal(e) {
  if (!e || e.target === document.getElementById('answerModal')) {
    document.getElementById('answerModal').classList.remove('show');
  }
}
