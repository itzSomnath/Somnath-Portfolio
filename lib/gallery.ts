/**
 * Distributes images into N columns so column heights stay balanced while the
 * curated order reads left-to-right, top-to-bottom. Pure → unit tested.
 * `weights` are relative column widths (e.g. 420/540/336 from Part 08).
 */
export function distribute<T extends { w: number; h: number }>(items: T[], weights: number[]): { item: T; index: number }[][] {
  const cols: { item: T; index: number }[][] = weights.map(() => []);
  const heights = weights.map(() => 0);
  items.forEach((item, index) => {
    let best = 0;
    for (let c = 1; c < cols.length; c++) if (heights[c] < heights[best] - 1e-6) best = c;
    cols[best].push({ item, index });
    // rendered height of this image in a column of width weights[best]
    heights[best] += (item.h / item.w) * weights[best] + 24; // + 24px gap
  });
  return cols;
}
