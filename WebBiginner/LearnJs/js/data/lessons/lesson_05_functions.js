/* ── Lesson 05: 関数 ── */
const LESSON_05 = {
  id: 'functions', label: '関数', icon: '🔧',
  chapter: 3, chapterName: '第3章 関数と構造',
  terms: ['なぜ関数を使うの？', '関数の構造', '引数（ひきすう）', '仮引数とパラメーター', '戻り値', 'console.log vs return', 'デフォルト引数', '関数式', 'アロー関数', 'スコープ', 'コールバック関数'],
  slides: [
    {
      title: 'なぜ関数が必要なの？',
      html: `
          <p>同じ処理を何度も書くのは大変。関数にまとめると1回書くだけで済む。</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:rgba(248,113,113,0.1);border:1px solid rgba(248,113,113,0.3);">
              <strong style="color:#f87171;">❌ 関数なし（同じコードを繰り返す）</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.72rem;">console.log(<span style="color:#c3e88d;">"Alice さん、こんにちは！"</span>);
console.log(<span style="color:#c3e88d;">"Bob さん、こんにちは！"</span>);
console.log(<span style="color:#c3e88d;">"Carol さん、こんにちは！"</span>);</div>
            </div>
            <div class="ls-col" style="background:rgba(166,227,161,0.1);border:1px solid rgba(166,227,161,0.3);">
              <strong style="color:#a6e3a1;">✅ 関数あり（1回書けば使い回せる）</strong>
              <div class="ls-code" style="margin-top:8px;font-size:0.72rem;"><span style="color:#c792ea;">function</span> greet(name) {
  console.log(name + <span style="color:#c3e88d;">" さん、こんにちは！"</span>);
}
greet(<span style="color:#c3e88d;">"Alice"</span>);
greet(<span style="color:#c3e88d;">"Bob"</span>);
greet(<span style="color:#c3e88d;">"Carol"</span>);</div>
            </div>
          </div>
          <div class="ls-note">💡 関数 = <strong>処理のレシピ</strong>。一度作れば何度でも呼び出せる！</div>`
    },
    {
      title: '関数の構造を分解しよう',
      html: `
          <p>関数は4つの部品でできている。それぞれの役割を覚えよう。</p>
          <div class="ls-code" style="line-height:2.2;"><span style="color:#c792ea;">function</span> <span style="color:#82aaff; text-decoration:underline;">add</span>(<span style="color:#f9a8d4; text-decoration:underline;">a, b</span>) {
  <span style="color:#c792ea;">return</span> <span style="color:#a6e3a1; text-decoration:underline;">a + b</span>;
}</div>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:3px solid #c792ea;">
              <strong style="color:#c792ea;">function</strong>：「関数を定義する」という宣言キーワード
            </div>
            <div class="ls-list-item" style="border-left:3px solid #82aaff;">
              <strong style="color:#82aaff;">add</strong>（関数名）：この関数を呼び出すときに使う名前
            </div>
            <div class="ls-list-item" style="border-left:3px solid #f9a8d4;">
              <strong style="color:#f9a8d4;">a, b</strong>（仮引数）：呼び出し時に渡される値を受け取る変数
            </div>
            <div class="ls-list-item" style="border-left:3px solid #a6e3a1;">
              <strong style="color:#a6e3a1;">return a + b</strong>（戻り値）：関数の結果として返す値
            </div>
          </div>
          <div class="ls-note">💡 まず「構造を覚える」ことが第一歩！意味は次のスライドで詳しく説明するよ。</div>`
    },
    {
      title: '引数（ひきすう）って何？',
      html: `
          <p><strong>引数</strong>とは、関数を呼び出すときに渡す「材料」のこと。</p>
          <div class="ls-demo" style="padding:14px;">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:0.82rem;">
              <div style="background:#1e293b;color:#fbbf24;padding:8px 14px;border-radius:8px;font-family:monospace;">greet(<span style="color:#c3e88d;">"Alice"</span>)</div>
              <div style="font-size:1.2rem;">→</div>
              <div style="background:#065f46;color:#6ee7b7;padding:8px 14px;border-radius:8px;">「Alice」という材料を関数に渡す</div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:0.82rem;margin-top:8px;">
              <div style="background:#1e293b;color:#fbbf24;padding:8px 14px;border-radius:8px;font-family:monospace;">add(<span style="color:#f78c6c;">3</span>, <span style="color:#f78c6c;">7</span>)</div>
              <div style="font-size:1.2rem;">→</div>
              <div style="background:#065f46;color:#6ee7b7;padding:8px 14px;border-radius:8px;">「3」と「7」の2つの材料を渡す</div>
            </div>
          </div>
          <div class="ls-code"><span style="color:#546e7a;">// 定義するとき：a, b が「仮引数」（受け皿）</span>
<span style="color:#c792ea;">function</span> add(<span style="color:#f9a8d4;">a</span>, <span style="color:#f9a8d4;">b</span>) {
  console.log(<span style="color:#f9a8d4;">a</span> + <span style="color:#f9a8d4;">b</span>);
}

<span style="color:#546e7a;">// 呼び出すとき：3, 7 が「引数」（実際の材料）</span>
add(<span style="color:#f78c6c;">3</span>, <span style="color:#f78c6c;">7</span>); <span style="color:#546e7a;">// → 10</span></div>
          <div class="ls-note">💡 <strong>仮引数</strong>は関数内だけで使える変数。呼び出すたびに中身が変わる。</div>`
    },
    {
      title: '引数の受け渡しを追いかけよう',
      html: `
          <p>引数がどう流れるか、順番に追いかけてみよう。</p>
          <div class="ls-code"><span style="color:#c792ea;">function</span> greet(<span style="color:#f9a8d4;">name</span>) {
  console.log(<span style="color:#c3e88d;">"こんにちは、"</span> + <span style="color:#f9a8d4;">name</span> + <span style="color:#c3e88d;">"さん！"</span>);
}

greet(<span style="color:#a6e3a1;">"Taro"</span>);   <span style="color:#546e7a;">// ① "Taro" が name に入る</span>
greet(<span style="color:#a6e3a1;">"Hanako"</span>); <span style="color:#546e7a;">// ② 次は "Hanako" が name に入る</span></div>
          <div class="ls-demo" style="font-size:0.82rem;padding:12px;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
              <div style="background:#1e293b;padding:5px 10px;border-radius:5px;font-family:monospace;color:#a6e3a1;">"Taro"</div>
              <div>→ <span style="color:#f9a8d4;">name</span> に代入</div>
              <div>→ <span style="color:#fbbf24;">"こんにちは、Taroさん！"</span></div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <div style="background:#1e293b;padding:5px 10px;border-radius:5px;font-family:monospace;color:#a6e3a1;">"Hanako"</div>
              <div>→ <span style="color:#f9a8d4;">name</span> に代入</div>
              <div>→ <span style="color:#fbbf24;">"こんにちは、Hanakoさん！"</span></div>
            </div>
          </div>
          <div class="ls-output">こんにちは、Taroさん！
こんにちは、Hanakoさん！</div>
          <div class="ls-note">✅ 同じ関数でも、渡す引数を変えれば結果が変わる！それが関数の強み。</div>`
    },
    {
      title: 'return と console.log の違い',
      html: `
          <p>これは初心者が最もつまずく部分！しっかり理解しよう。</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:rgba(99,102,241,0.1);border:1px solid rgba(99,102,241,0.3);">
              <strong style="color:#818cf8;">console.log</strong><br>
              <small style="color:#94a3b8;">画面に表示するだけ。値は外に出ない。</small>
              <div class="ls-code" style="margin-top:6px;font-size:0.72rem;"><span style="color:#c792ea;">function</span> showDouble(n) {
  console.log(n * <span style="color:#f78c6c;">2</span>); <span style="color:#546e7a;">// 表示のみ</span>
}
<span style="color:#c792ea;">const</span> x = showDouble(<span style="color:#f78c6c;">5</span>);
console.log(x); <span style="color:#546e7a;">// undefined！</span></div>
            </div>
            <div class="ls-col" style="background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.3);">
              <strong style="color:#fbbf24;">return</strong><br>
              <small style="color:#94a3b8;">値を外に渡す。変数で受け取れる。</small>
              <div class="ls-code" style="margin-top:6px;font-size:0.72rem;"><span style="color:#c792ea;">function</span> getDouble(n) {
  <span style="color:#c792ea;">return</span> n * <span style="color:#f78c6c;">2</span>; <span style="color:#546e7a;">// 値を返す</span>
}
<span style="color:#c792ea;">const</span> x = getDouble(<span style="color:#f78c6c;">5</span>);
console.log(x); <span style="color:#546e7a;">// 10 ✅</span></div>
            </div>
          </div>
          <div class="ls-warn">⚠️ 「表示したいだけ」なら console.log。「結果を他の処理で使いたい」なら return！</div>`
    },
    {
      title: 'return で値を返す・使い回す',
      html: `
          <p><code>return</code> した値は変数に入れたり、そのまま計算に使える。</p>
          <div class="ls-code"><span style="color:#c792ea;">function</span> add(a, b) {
  <span style="color:#c792ea;">return</span> a + b;
}

<span style="color:#546e7a;">// ① 変数に受け取る</span>
<span style="color:#c792ea;">const</span> sum = add(<span style="color:#f78c6c;">3</span>, <span style="color:#f78c6c;">7</span>);
console.log(sum);        <span style="color:#546e7a;">// 10</span>

<span style="color:#546e7a;">// ② そのまま計算に使う</span>
console.log(add(<span style="color:#f78c6c;">2</span>, <span style="color:#f78c6c;">3</span>) * <span style="color:#f78c6c;">10</span>); <span style="color:#546e7a;">// 50</span>

<span style="color:#546e7a;">// ③ 別の関数の引数に渡す</span>
console.log(add(add(<span style="color:#f78c6c;">1</span>, <span style="color:#f78c6c;">2</span>), <span style="color:#f78c6c;">3</span>)); <span style="color:#546e7a;">// 6</span></div>
          <div class="ls-output">10
50
6</div>
          <div class="ls-note">💡 return があると、関数の結果をどこでも使い回せる！</div>`
    },
    {
      title: 'アロー関数で短く書く',
      html: `
          <p>慣れてきたら <strong>アロー関数</strong> で短く書ける。動きは同じ。</p>
          <div class="ls-code"><span style="color:#546e7a;">// ① 通常の function</span>
<span style="color:#c792ea;">function</span> double(n) {
  <span style="color:#c792ea;">return</span> n * <span style="color:#f78c6c;">2</span>;
}

<span style="color:#546e7a;">// ② アロー関数（{} と return を省略できる）</span>
<span style="color:#c792ea;">const</span> double = (n) => n * <span style="color:#f78c6c;">2</span>;

<span style="color:#546e7a;">// ③ 引数が1つなら () も省略可</span>
<span style="color:#c792ea;">const</span> double = n => n * <span style="color:#f78c6c;">2</span>;

console.log(double(<span style="color:#f78c6c;">5</span>)); <span style="color:#546e7a;">// 10</span></div>
          <div class="ls-note">✅ 最初は <code>function</code> 形式で書いて、慣れてからアロー関数に移行しよう！</div>`
    }
  ],
  challenge: {
    type: 'console',
    taskTitle: '🎯 面積を計算する関数を作ろう',
    taskDesc: '幅(width)と高さ(height)を引数で受け取り、面積（width × height）を return する関数 area() を定義して、area(5, 4) と area(10, 3) の結果を出力しよう！',
    useConcepts: ['function', '引数', 'return', 'console.log'],
    expected: '20\n30',
    requirements: [
      { desc: 'area(5, 4) → 20 が出力される',  line: 0, value: '20', pts: 50 },
      { desc: 'area(10, 3) → 30 が出力される', line: 1, value: '30', pts: 50 },
    ],
    hint: '// width と height を引数に受け取る\nfunction area(width, height) {\n  return width * height; // ← return で結果を返す\n}\n\n// 定義した関数を呼び出す\nconsole.log(area(5, 4));\nconsole.log(area(10, 3));',
    answer: 'function area(width, height) {\n  return width * height;\n}\nconsole.log(area(5, 4));\nconsole.log(area(10, 3));',
    starter: '// ① area 関数を定義しよう（引数: width, height）\n\n\n// ② area(5, 4) と area(10, 3) を console.log で出力しよう\n'
  }
};
