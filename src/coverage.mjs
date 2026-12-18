function requirePoints(points) {
  if (!Array.isArray(points)) throw new TypeError('points must be an array');
  for (const p of points) {
    if (!Array.isArray(p) || p.length !== 2 || !p.every(Number.isFinite)) {
      throw new TypeError('each point must contain two finite coordinates');
    }
  }
}

function direction(from, to, squared) {
  if (!from.length || !to.length) return 0;
  let matches = 0;
  for (const [x,y] of from) {
    for (const [a,b] of to) {
      if ((x-a)**2+(y-b)**2 <= squared) { matches++; break; }
    }
  }
  return matches/from.length;
}

export function evaluateLine(reference, prediction, { palmWidth=320, fraction=0.02, minimum=0.85 } = {}) {
  requirePoints(reference);
  requirePoints(prediction);
  if (![palmWidth,fraction,minimum].every(Number.isFinite) ||
      palmWidth<=0 || fraction<=0 || fraction>1 || minimum<=0 || minimum>1 ||
      !Number.isFinite((palmWidth*fraction)**2)) throw new RangeError('invalid scoring parameters');
  const tolerance = palmWidth*fraction;
  const recall = direction(reference,prediction,tolerance**2);
  const precision = direction(prediction,reference,tolerance**2);
  return { tolerance, recall, precision, pass: recall>=minimum && precision>=minimum };
}
