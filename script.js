const n1Input   = document.getElementById('n1');
const n2Input   = document.getElementById('n2');
const exprEl    = document.getElementById('expr');
const resultEl  = document.getElementById('result');
const btnClear  = document.getElementById('btnClear');
const opBtns    = document.querySelectorAll('.op');

const symbols = { add: '+', sub: '−', mul: '×', div: '÷' };

function getVals() {
  return [parseFloat(n1Input.value), parseFloat(n2Input.value)];
}

function showResult(val, expr) {
  resultEl.className = 'display-result is-accent flash';
  resultEl.textContent = isNaN(val) ? '—' : formatNum(val);
  exprEl.textContent = expr;
  void resultEl.offsetWidth; // reflow for re-animation
}

function showError(msg) {
  resultEl.className = 'display-result is-error flash';
  resultEl.textContent = msg;
  void resultEl.offsetWidth;
}

function formatNum(n) {
  if (!isFinite(n)) return '∞';
  // trim floating point noise
  const s = parseFloat(n.toPrecision(12)).toString();
  return s;
}

function setActive(btn) {
  opBtns.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  setTimeout(() => btn.classList.remove('active'), 300);
}

opBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const [a, b] = getVals();
    const op = btn.dataset.op;
    const sym = symbols[op];

    if (isNaN(a) || isNaN(b)) {
      showError('enter both values');
      return;
    }

    setActive(btn);

    let result;
    if (op === 'add') result = a + b;
    if (op === 'sub') result = a - b;
    if (op === 'mul') result = a * b;
    if (op === 'div') {
      if (b === 0) { showError('div by zero'); return; }
      result = a / b;
    }

    showResult(result, `${a} ${sym} ${b}`);
  });
});

btnClear.addEventListener('click', () => {
  n1Input.value = '';
  n2Input.value = '';
  resultEl.className = 'display-result';
  resultEl.textContent = '0';
  exprEl.textContent = '—';
});

// Keyboard: Enter triggers last active op, Escape clears
let lastOp = null;
opBtns.forEach(btn => {
  btn.addEventListener('click', () => { lastOp = btn; });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && lastOp) lastOp.click();
  if (e.key === 'Escape') btnClear.click();
  if (e.key === '+') document.querySelector('[data-op="add"]').click();
  if (e.key === '-') document.querySelector('[data-op="sub"]').click();
  if (e.key === '*') document.querySelector('[data-op="mul"]').click();
  if (e.key === '/') { e.preventDefault(); document.querySelector('[data-op="div"]').click(); }
});
