// 해와 만 나이가 함께 소수인 때. 만 나이는 생일부터 y-b, 생일 전에는 y-b-1이다.
(function (g) {
  const prime = n => { if (!Number.isInteger(n) || n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  // b년생이 y년에 맞는 때: {before: 생일 전 나이 또는 0, after: 생일부터 나이 또는 0}
  function at(b, y) {
    const a = y - b, ok = n => prime(y) && prime(n) ? n : 0;
    return { before: ok(a - 1), after: ok(a) };
  }
  function life(b, max = 100) {
    const r = [];
    for (let y = b; y <= b + max; y++) { const t = at(b, y); if (t.before || t.after) r.push({ y, ...t }); }
    return r;
  }
  const P = { prime, at, life };
  if (typeof module !== 'undefined') module.exports = P; else g.P = P;
})(this);
