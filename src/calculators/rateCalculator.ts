/*
((time to craft / amount per craft)*crafting speed)*(prod bonus % + 1)
*/

/**
 * Calculate the item output rate.
 * @param timeToCraft The amount of time to finish the crafting operation, in seconds.
 * @param amountOutputPerCraftOperation The amount of items that get outputted at the end of a crafting operation.
 * @param machineCraftingSpeed The crafting speed of the machine, e.g. 0.75 for Assembling Machine 2 with no modules or beacons.
 * @param machineProductivityBonusPercentage The PERCENTAGE production bonus, e.g. 4 (4%) for a single productivity module 1, not 0.04
 * @returns The output rate in seconds. E.g. 1.25/s
 */
export function calculateOutputRate(timeToCraftSeconds: number, amountOutputPerCraftOperation: number, machineCraftingSpeed: number, machineProductivityBonusPercentage: number) {

    const outputRate = ((amountOutputPerCraftOperation/timeToCraftSeconds)*machineCraftingSpeed)*(1+(machineProductivityBonusPercentage/100))

    return outputRate;
}