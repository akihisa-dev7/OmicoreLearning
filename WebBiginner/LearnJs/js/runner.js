/* ── JS Code Runner ── */
function executeCode(code) {
  try {
    const fn = new Function(`
      const __logs = [];
      const console = {
        log: (...args) => __logs.push(args.map(a =>
          typeof a === 'object' && a !== null ? JSON.stringify(a) : String(a)).join(' ')),
        error: (...args) => __logs.push('エラー: ' + args.join(' ')),
        warn: (...args) => __logs.push('警告: ' + args.join(' ')),
      };
      try {
        ${code}
      } catch(e) {
        __logs.push('エラー: ' + e.message);
      }
      return __logs;
    `);
    const logs = fn();
    return { output: logs.join('\n'), error: null };
  } catch(e) {
    return { output: '', error: e.message };
  }
}
