/* ── Lesson 04: 繰り返し ── */
const LESSON_04 = {
  id: 'loops', label: '繰り返し', icon: '🔁',
  chapter: 2, chapterName: '第2章 制御フロー',
  terms: ['for ループ', 'while', 'break と continue', '比較演算子'],
  slides: [
    {
      title: 'for ループの構造',
      html: `
          <p>指定した回数だけ処理を繰り返す。</p>
          <div class="ls-code"><span style="color:#c792ea;">for</span> (<span style="color:#c792ea;">let</span> i = <span style="color:#f78c6c;">0</span>; i < <span style="color:#f78c6c;">5</span>; i++) {
  <span style="color:#c792ea;">console</span>.log(i);
}</div>
          <div class="ls-output">0
1
2
3
4</div>
          <div class="ls-list" style="font-size:0.78rem;">
            <div class="ls-list-item"><code>let i = 0</code>：初期化（最初の値）</div>
            <div class="ls-list-item"><code>i &lt; 5</code>：継続条件（false になったら終わり）</div>
            <div class="ls-list-item"><code>i++</code>：更新（毎回 i を +1）</div>
          </div>`
    },
    {
      title: 'ループで合計を計算',
      html: `
          <p>ループを使って 1〜5 の合計を計算してみよう。</p>
          <div class="ls-code"><span style="color:#c792ea;">let</span> sum = <span style="color:#f78c6c;">0</span>;
<span style="color:#c792ea;">for</span> (<span style="color:#c792ea;">let</span> i = <span style="color:#f78c6c;">1</span>; i <= <span style="color:#f78c6c;">5</span>; i++) {
  sum += i;  <span style="color:#546e7a;">// sum = sum + i</span>
}
<span style="color:#c792ea;">console</span>.log(sum); <span style="color:#546e7a;">// 15</span></div>
          <div class="ls-output">15</div>
          <div class="ls-note">💡 <code>+=</code> は <code>sum = sum + i</code> の省略形。</div>`
    },
    {
      title: 'while ループ',
      html: `
          <p>条件が true の間ずっとループする。</p>
          <div class="ls-code"><span style="color:#c792ea;">let</span> n = <span style="color:#f78c6c;">1</span>;
<span style="color:#c792ea;">while</span> (n <= <span style="color:#f78c6c;">3</span>) {
  <span style="color:#c792ea;">console</span>.log(<span style="color:#c3e88d;">"n = "</span> + n);
  n++;
}</div>
          <div class="ls-output">n = 1
n = 2
n = 3</div>
          <div class="ls-warn">⚠️ 更新を忘れると無限ループになる！必ず n++ を書こう。</div>`
    }
  ],
  challenge: {
    type: 'console',
    taskTitle: '🎯 1から10の偶数だけ出力しよう',
    taskDesc: 'for ループを使って 1〜10 の中の偶数（2,4,6,8,10）だけを出力しよう！',
    useConcepts: ['for', 'if', '%（余り）'],
    expected: '2\n4\n6\n8\n10',
    requirements: [
      { desc: '2 が出力される',  contains: '2',  pts: 20 },
      { desc: '4 が出力される',  contains: '4',  pts: 20 },
      { desc: '6 が出力される',  contains: '6',  pts: 20 },
      { desc: '8 が出力される',  contains: '8',  pts: 20 },
      { desc: '10 が出力される', contains: '10', pts: 20 },
    ],
    hint: 'for (let i = 1; i <= 10; i++) {\n  if (i % 2 === 0) {\n    console.log(i);\n  }\n}',
    answer: 'for (let i = 1; i <= 10; i++) {\n  if (i % 2 === 0) {\n    console.log(i);\n  }\n}',
    starter: '// for ループで 1〜10 をチェックしよう\n// i % 2 === 0 が偶数の条件\n'
  }
};
