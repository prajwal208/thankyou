/** Shared box for the cusped "jharokha" arch that frames the couple's portraits. */
export const ARCH = { width: 300, height: 400 };

const LOBES = 5;
const f = (n: number) => n.toFixed(2);

/** A scalloped Mughal arch: straight jambs, five lobes a side, and a pointed crown. */
export function archPath({ width: w, height: h } = ARCH) {
  const spring = w * 0.56;
  const crown = w * 0.075;
  const left = Array.from({ length: LOBES + 1 }, (_, i) => {
    const angle = (i / LOBES) * (Math.PI * 0.45);
    return [w / 2 - w * 0.465 * Math.cos(angle), spring - (spring - crown) * Math.sin(angle)];
  });
  const right = left.map(([x, y]) => [w - x, y]).reverse();

  const lobes = (points: number[][]) =>
    points
      .slice(1)
      .map(([x, y], i) => {
        const r = Math.hypot(x - points[i][0], y - points[i][1]) * 0.56;
        return `A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y)}`;
      })
      .join("");

  const [lx, ly] = left[LOBES];
  const [rx, ry] = right[0];
  return [
    `M0 ${h}V${f(spring)}H${f(left[0][0])}`,
    lobes(left),
    `Q${f((lx + w / 2) / 2 + w * 0.02)} ${f(ly)} ${f(w / 2)} 0`,
    `Q${f((rx + w / 2) / 2 - w * 0.02)} ${f(ry)} ${f(rx)} ${f(ry)}`,
    lobes(right),
    `H${w}V${h}Z`,
  ].join("");
}
