/* ── Lesson 02a: 配列（基本）── */
const LESSON_02A = {
  id: 'arrays_basic', label: '配列（基本）', icon: '📋',
  chapter: 1, chapterName: '第1章 基本出力',
  terms: ['配列 (Array)', 'インデックス', '文字列 (String)', '数値 (Number)'],
  slides: [
    {
      title: '配列（Array）とは？',
      html: `
          <p>変数は1つの値しか入らないが、<strong>配列</strong>を使えば複数の値を1つの名前でまとめて管理できる。</p>
          <div class="ls-two-col">
            <div class="ls-col" style="background:rgba(248,113,113,0.1);border:1px solid rgba(248,113,113,0.3);">
              <strong style="color:#f87171;">❌ 変数を3つ用意</strong>
              <div class="ls-code" style="margin-top:6px;font-size:0.72rem;"><span style="color:#c792ea;">const</span> fruit1 = <span style="color:#c3e88d;">"apple"</span>;
<span style="color:#c792ea;">const</span> fruit2 = <span style="color:#c3e88d;">"banana"</span>;
<span style="color:#c792ea;">const</span> fruit3 = <span style="color:#c3e88d;">"cherry"</span>;</div>
            </div>
            <div class="ls-col" style="background:rgba(166,227,161,0.1);border:1px solid rgba(166,227,161,0.3);">
              <strong style="color:#a6e3a1;">✅ 配列なら1つにまとめられる</strong>
              <div class="ls-code" style="margin-top:6px;font-size:0.72rem;"><span style="color:#c792ea;">const</span> fruits = [
  <span style="color:#c3e88d;">"apple"</span>,
  <span style="color:#c3e88d;">"banana"</span>,
  <span style="color:#c3e88d;">"cherry"</span>
];</div>
            </div>
          </div>
          <div class="ls-note">💡 配列は <code>[ ]</code>（角括弧）で作る。値はカンマ区切りで並べる。</div>`
    },
    {
      title: 'インデックスで取り出す',
      html: `
          <p>配列の各要素には <strong>0から始まる番号（インデックス）</strong> が付いている。</p>
          <div class="ls-demo" style="padding:14px 16px;">
            <div style="display:flex;gap:6px;align-items:flex-end;flex-wrap:wrap;">
              <div style="text-align:center;">
                <div style="font-size:0.7rem;color:#f59e0b;margin-bottom:3px;">index: 0</div>
                <div style="background:rgba(245,158,11,0.15);border:1px solid rgba(245,158,11,0.4);padding:8px 14px;border-radius:6px;font-family:monospace;color:#fbbf24;">"apple"</div>
              </div>
              <div style="text-align:center;">
                <div style="font-size:0.7rem;color:#f59e0b;margin-bottom:3px;">index: 1</div>
                <div style="background:rgba(245,158,11,0.15);border:1px solid rgba(245,158,11,0.4);padding:8px 14px;border-radius:6px;font-family:monospace;color:#fbbf24;">"banana"</div>
              </div>
              <div style="text-align:center;">
                <div style="font-size:0.7rem;color:#f59e0b;margin-bottom:3px;">index: 2</div>
                <div style="background:rgba(245,158,11,0.15);border:1px solid rgba(245,158,11,0.4);padding:8px 14px;border-radius:6px;font-family:monospace;color:#fbbf24;">"cherry"</div>
              </div>
            </div>
          </div>
          <div class="ls-code"><span style="color:#c792ea;">const</span> fruits = [<span style="color:#c3e88d;">"apple"</span>, <span style="color:#c3e88d;">"banana"</span>, <span style="color:#c3e88d;">"cherry"</span>];

console.log(fruits[<span style="color:#f78c6c;">0</span>]); <span style="color:#546e7a;">// apple  ← 最初は 0 番</span>
console.log(fruits[<span style="color:#f78c6c;">1</span>]); <span style="color:#546e7a;">// banana</span>
console.log(fruits[<span style="color:#f78c6c;">2</span>]); <span style="color:#546e7a;">// cherry</span>
console.log(fruits[<span style="color:#f78c6c;">3</span>]); <span style="color:#546e7a;">// undefined（存在しない）</span></div>
          <div class="ls-warn">⚠️ インデックスは <strong>0 から</strong>！3つの要素なら 0・1・2 が使える番号。</div>`
    },
    {
      title: 'length と push',
      html: `
          <p>配列には便利なプロパティ・メソッドがある。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> nums = [<span style="color:#f78c6c;">10</span>, <span style="color:#f78c6c;">20</span>, <span style="color:#f78c6c;">30</span>];

<span style="color:#546e7a;">// 要素の数を調べる</span>
console.log(nums.length); <span style="color:#546e7a;">// 3</span>

<span style="color:#546e7a;">// 末尾に要素を追加</span>
nums.push(<span style="color:#f78c6c;">40</span>);
console.log(nums.length); <span style="color:#546e7a;">// 4</span>
console.log(nums[<span style="color:#f78c6c;">3</span>]);    <span style="color:#546e7a;">// 40</span></div>
          <div class="ls-list">
            <div class="ls-list-item" style="border-left:3px solid #f59e0b;">
              <strong style="color:#fbbf24;">.length</strong>：配列に何個の要素があるか（数）を返す
            </div>
            <div class="ls-list-item" style="border-left:3px solid #f59e0b;">
              <strong style="color:#fbbf24;">.push(値)</strong>：配列の末尾に新しい要素を追加する
            </div>
          </div>
          <div class="ls-note">✅ 最後の要素は <code>配列[配列.length - 1]</code> でいつでも取れる！</div>`
    }
  ],
  challenge: {
    type: 'console',
    taskTitle: '🎯 配列を作って情報を取り出そう',
    taskDesc: '["Tokyo", "Osaka", "Kyoto"] を配列 cities に入れて、1番目の都市・3番目の都市・要素数の順に出力しよう！',
    useConcepts: ['const', '配列 [ ]', 'インデックス', '.length'],
    expected: 'Tokyo\nKyoto\n3',
    requirements: [
      { desc: '1行目が "Tokyo"（index 0）', line: 0, value: 'Tokyo', pts: 35 },
      { desc: '2行目が "Kyoto"（index 2）', line: 1, value: 'Kyoto', pts: 35 },
      { desc: '3行目が "3"（.length）',      line: 2, value: '3',     pts: 30 },
    ],
    hint: 'const cities = ["Tokyo", "Osaka", "Kyoto"];\nconsole.log(cities[0]);      // 1番目\nconsole.log(cities[2]);      // 3番目\nconsole.log(cities.length);  // 要素数',
    answer: 'const cities = ["Tokyo", "Osaka", "Kyoto"];\nconsole.log(cities[0]);\nconsole.log(cities[2]);\nconsole.log(cities.length);',
    starter: '// cities 配列を作ろう\n\n// 1番目の都市を出力\n\n// 3番目の都市を出力\n\n// 要素数を出力\n'
  }
};
