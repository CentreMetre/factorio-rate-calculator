

/**
 * Calculate the amount of machines required to in total output the desired output rate from all machines.
 * @param machineOutputRate The output rate of a single machine in items/s
 * @param desiredTotalOutputRate The desired total amount of items per second
 */
export function calculateMachinesRequiredForRate(machineOutputRate: number, desiredTotalOutputRate: number) {
    return desiredTotalOutputRate / machineOutputRate;
}