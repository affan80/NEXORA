/**
 * The NEXORA mark: a segmented "N" in a 100×100 box (y down).
 * Five parts = five disciplines: left stem, three stepped diagonal bars, right stem.
 * Shared by the 2D logo and the 3D hero model so they can never drift apart.
 */
export const MARK: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
  [[0, 0], [17, 0], [17, 100], [0, 100]],
  [[20.75, 0], [37.75, 16.85], [37.75, 58.85], [20.75, 42]],
  [[41.5, 20.57], [58.5, 37.43], [58.5, 79.43], [41.5, 62.57]],
  [[62.25, 41.15], [79.25, 58], [79.25, 100], [62.25, 83.15]],
  [[83, 0], [100, 0], [100, 100], [83, 100]],
];

export const markPath = (i: number) => `M${MARK[i].map(([x, y]) => `${x} ${y}`).join(" L")}Z`;
