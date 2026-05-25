/* ================================================================
   CODE EDITOR & LIVE PREVIEW
================================================================ */
function runCode() {
  document.getElementById('preview-iframe').srcdoc =
    document.getElementById('code-editor').value;
}

let debTimer;
document.getElementById('code-editor').addEventListener('input', () => {
  clearTimeout(debTimer);
  debTimer = setTimeout(() => {
    runCode();
    // challenge phase が表示中ならリアルタイム採点チェックを走らせる
    if (!document.getElementById('challenge-phase').classList.contains('hidden')) {
      liveCheckRequirements();
    }
  }, 400);
});

document.getElementById('code-editor').addEventListener('keydown', e => {
  if (e.ctrlKey && e.key === 'Enter') {
    e.preventDefault();
    runCode();
  }
  if (e.key === 'Tab') {
    e.preventDefault();
    const ta = e.target;
    const s  = ta.selectionStart;
    ta.value = ta.value.substring(0, s) + '  ' + ta.value.substring(ta.selectionEnd);
    ta.selectionStart = ta.selectionEnd = s + 2;
  }
});
