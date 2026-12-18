// At the same scroll speed, advance each animation at 40% of its original rate.
export function scrollDistance(viewportPercent: number) {
  return "+=" + viewportPercent * 2.5 + "%";
}
