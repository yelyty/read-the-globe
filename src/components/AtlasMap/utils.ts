const SLID = 'rtg-map-slid';

export const EDGE_SLACK = 2;
export const FRAME_SHARE = 0.8;
export const AUTO_SCROLL_MS = 400;

export function hasSeenSlideHint(): boolean {
  try {
    return localStorage.getItem(SLID) === '1';
  } catch {
    return false;
  }
}

export function rememberSlideHint(): void {
  try {
    localStorage.setItem(SLID, '1');
  } catch {
    // The hint may appear again in private browsing.
  }
}

/**
 * Finds the horizontal centre of the densest group of marks
 * that fits within the available frame width.
 */
export function findMarkFrame(
  positions: number[],
  frameWidth: number
): number | null {
  if (positions.length === 0) return null;

  const sorted = [...positions].sort(
    (positionA, positionB) => positionA - positionB
  );

  let bestStart = sorted[0];
  let bestEnd = sorted[0];
  let end = 0;

  for (let start = 0; start < sorted.length; start++) {
    while (
      end < sorted.length &&
      sorted[end] - sorted[start] <= frameWidth * FRAME_SHARE
    ) {
      end++;
    }

    if (end - start > bestEnd - bestStart + 1) {
      bestStart = sorted[start];
      bestEnd = sorted[end - 1];
    }
  }

  return (bestStart + bestEnd) / 2;
}
