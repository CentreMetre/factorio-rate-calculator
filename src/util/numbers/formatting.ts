const PRECISION = 10;

/**
 * Removes floating point noise by rounding to PRECISION (10) decimal places.
 *
 * e.g. clean(4.800000000000001) → 4.8, clean(2.9999999999999996) → 3
 *
 * Use only for display, or just before Math.ceil, Math.floor or equality checks,
 * where tiny errors could push a value across a boundary.
 *
 * Never pass a cleaned value into further calculations. Dividing by a rounded
 * value introduces real errors far larger than the float noise being removed,
 * e.g. 1 / clean(1 / 4.8) gives 4.800000000768 instead of 4.8.
 *
 * @param n The raw, full precision number.
 * @returns n rounded to PRECISION decimal places, with trailing zeros dropped.
 */
export function clean(n: number): number {
    return Number(n.toFixed(PRECISION));
}

// Not needed until adding custom dp settings.
// export function roundOutput(number: number): number {
//     return Math.floor(number);
// } 

/**
 * Round machines to ceiling for required machines count.
 * @param machineCount The amount of machines
 */
export function roundMachines(machineCount: number){
    return Math.ceil(clean(machineCount));
}