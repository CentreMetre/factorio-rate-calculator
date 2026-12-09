const PRECISION = 10;

export function clean(n: number): number {
  return Number(n.toFixed(PRECISION));
}

// Not needed until adding custom dp settings.
// export function roundOutput(number: number): number {
//     return Math.floor(number);
// } 