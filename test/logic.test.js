const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), P = require('../logic.js');
const page = fs.readFileSync(__dirname + '/../index.html', 'utf8');
// 체로 따로 거른 소수와 견준다
const N = 2300, sieve = Array(N).fill(true); sieve[0] = sieve[1] = false;
for (let i = 2; i < N; i++) if (sieve[i]) for (let j = i * 2; j < N; j += i) sieve[j] = false;
test('소수 판정이 체와 같다', () => { for (let i = 0; i < N; i++) assert.strictEqual(P.prime(i), sieve[i]); });
test('날마다 나이를 세어도 같다', () => {   // 7월 1일생으로 보고 1월과 12월의 만 나이를 따로 셈
  const age = (b, y, m) => y - b - (m < 7 ? 1 : 0);
  for (let b = 1900; b <= 2100; b++) {
    const want = []; for (let y = b; y <= b + 100; y++) { const [p, q] = [age(b, y, 1), age(b, y, 12)]; if (sieve[y] && ((p > 0 && sieve[p]) || sieve[q])) want.push(y); }
    assert.deepStrictEqual(P.life(b).map(t => t.y), want);
  }
});
test('페이지에 적은 말', () => {
  for (let y = 2018; y < 2027; y++) assert.ok(!sieve[y]);
  assert.ok(sieve[2017] && sieve[2027] && sieve[2029] && page.includes('10년 만'));
  assert.deepStrictEqual(P.at(2024, 2027), { before: 2, after: 3 });
  const ys = []; for (let y = 1900; y <= 2130; y++) if (sieve[y]) ys.push(y);
  const gaps = ys.slice(1).map((y, i) => y - ys[i]); assert.strictEqual(Math.max(...gaps), 22); assert.strictEqual(ys[gaps.indexOf(22)], 1951);
  for (let b = 1900; b <= 2100; b++) for (const t of P.life(b)) { if (b % 2 === 0) assert.ok(t.after && (!t.before || t.before === 2)); else assert.ok((t.before && !t.after) || t.after === 2); }
});
test('README의 많은 해와 적은 해', () => {
  const md = fs.readFileSync(__dirname + '/../README.md', 'utf8'), R = {};
  for (let b = 1930; b <= 2027; b++) (R[P.life(b).length] ??= []).push(b);
  const k = Object.keys(R).map(Number);
  for (const n of [Math.max(...k), Math.min(...k)]) assert.ok(md.includes(`${n}번(${R[n].join(', ')}년생)`), String(n));
});
