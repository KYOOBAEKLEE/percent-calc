// 퍼센트 계산 — 확인일 2026-12-06. 순수 산수라 연도별 기준 변경 없음.
function r(x, d) { var k = Math.pow(10, d == null ? 2 : d); return Math.round(x * k + (x >= 0 ? 1e-9 : -1e-9)) / k; }
function partOf(a, p) { return r(a * p / 100); }                 // A의 P% 는?
function ratio(part, whole) { return whole ? r(part / whole * 100) : NaN; } // A는 B의 몇 %?
function change(from, to) { return from ? r((to - from) / Math.abs(from) * 100) : NaN; } // 증감률(%)
function pp(fromPct, toPct) { return r(toPct - fromPct); }      // 퍼센트포인트 차이
function discount(price, p1, p2) {                                // 할인가(중복 할인은 차례로 곱함)
  var f = (1 - p1 / 100) * (1 - (p2 || 0) / 100);
  return { final: r(price * f), saved: r(price * (1 - f)), totalPct: r((1 - f) * 100) };
}
function original(after, p) { return p < 100 ? r(after / (1 - p / 100)) : NaN; } // 할인 후 가격 → 원래 가격
function applyChange(a, p) { return r(a * (1 + p / 100)); }      // A를 P% 올리면/내리면(음수)

if (typeof module !== 'undefined') module.exports = { partOf: partOf, ratio: ratio, change: change, pp: pp, discount: discount, original: original, applyChange: applyChange };

// 검증: node percent.js
if (typeof require !== 'undefined' && require.main === module) {
  var a = require('assert');
  a.strictEqual(partOf(50000, 20), 10000);
  a.strictEqual(ratio(30, 120), 25);
  a.strictEqual(ratio(1, 3), 33.33);
  a.ok(isNaN(ratio(5, 0)));
  a.strictEqual(change(200, 250), 25);
  a.strictEqual(change(250, 200), -20);          // 25% 올랐다 20% 내리면 원래 값
  a.ok(isNaN(change(0, 10)));
  a.strictEqual(change(-100, -50), 50);          // 적자 축소는 개선(+)
  a.strictEqual(pp(10, 15), 5);                  // 10%→15%: 5%p, 증감률은 50%
  a.strictEqual(change(10, 15), 50);
  var d = discount(100000, 50, 20);              // 50% 후 추가 20% = 60% (70% 아님)
  a.strictEqual(d.final, 40000); a.strictEqual(d.totalPct, 60); a.strictEqual(d.saved, 60000);
  a.strictEqual(discount(39900, 30).final, 27930);
  a.strictEqual(original(27930, 30), 39900);
  a.strictEqual(applyChange(10320, 3.68), 10699.78); // 2026 최저임금 10,320원 × 1.0368 ≈ 10,700원
  a.strictEqual(change(10320, 10700), 3.68);
  a.strictEqual(applyChange(applyChange(100, 10), -10), 99); // 10% 올리고 10% 내리면 99
  console.log('ok 퍼센트 검증 통과');
}
