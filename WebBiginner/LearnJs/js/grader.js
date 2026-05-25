/* ── JS Grader ── */

function gradeConsole(actual, expected) {
  const norm = s => s.trim().replace(/\r\n/g, '\n').replace(/\n+$/, '');
  return norm(actual) === norm(expected);
}

function checkConsoleRequirement(req, actual) {
  const lines = actual.trim().split('\n');
  if (req.line !== undefined) {
    return (lines[req.line] || '').trim() === String(req.value).trim();
  }
  if (req.contains !== undefined) {
    return lines.some(l => l.includes(String(req.contains)));
  }
  if (req.matchAll !== undefined) {
    const norm = s => s.trim().replace(/\r\n/g, '\n').replace(/\n+$/, '');
    return norm(actual) === norm(req.matchAll);
  }
  return false;
}

function checkDomRequirement(req, doc) {
  if (!req.selector) return false;
  try {
    const els = doc.querySelectorAll(req.selector);
    if (els.length === 0) return false;
    const el = els[0];
    if (req.textContent !== undefined) {
      return el.textContent.trim().includes(req.textContent.trim());
    }
    if (req.style !== undefined) {
      const computed = doc.defaultView.getComputedStyle(el);
      return computed[req.style] === req.value || el.style[req.style] === req.value;
    }
    if (req.attr !== undefined) {
      return el.getAttribute(req.attr) !== null;
    }
    return true;
  } catch(e) {
    return false;
  }
}

function buildReqItem(req, passed) {
  const div = document.createElement('div');
  div.className = 'req-item';
  const check = document.createElement('span');
  check.className = 'req-check' + (passed ? ' ok' : '');
  check.textContent = passed ? '✓' : '';
  const text = document.createElement('span');
  text.textContent = req.desc || req.matchAll || req.contains || '';
  const pts = document.createElement('span');
  pts.className = 'req-pts';
  pts.textContent = req.pts + 'pt';
  div.appendChild(check);
  div.appendChild(text);
  div.appendChild(pts);
  return div;
}
