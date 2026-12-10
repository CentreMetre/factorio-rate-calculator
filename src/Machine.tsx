import { useId, useState } from "react"
import { calculateOutputRate } from "./calculators/rateCalculator";
import { clean } from "./util/numbers/formatting";

export type machineProps = {
    craftingSpeed: number,
    producivityPercentage: number,
    itemCraftTime: number,
    itemCraftOutputAmount: number,
    itemName: string
}

export function Machine(props: machineProps) {

    const [itemName, setItemName] = useState<string>(props.itemName);

    const [craftingSpeed, setCraftingSpeed] = useState<number>(props.craftingSpeed);
    const [producivityPercentage, setProductivityPercentage] = useState<number>(props.producivityPercentage);

    const [itemCraftTime, setItemCraftTime] = useState<number>(props.itemCraftTime);
    const [itemCraftOutputAmount, setItemCraftOutputAmount] = useState<number>(props.itemCraftOutputAmount);

    const outputRate = calculateOutputRate(itemCraftTime, itemCraftOutputAmount, craftingSpeed, producivityPercentage)

    function handleCraftingSpeedChange(e: React.ChangeEvent<HTMLInputElement>) {
        setCraftingSpeed(e.target.valueAsNumber);
    }

    function handleProductivityPercentageChange(e: React.ChangeEvent<HTMLInputElement>) {
        setProductivityPercentage(e.target.valueAsNumber);
    }

    function handleItemCraftTimeChange(e: React.ChangeEvent<HTMLInputElement>) {
        setItemCraftTime(e.target.valueAsNumber);
    }

    function handleItemCraftOutputAmountChange(e: React.ChangeEvent<HTMLInputElement>) {
        setItemCraftOutputAmount(e.target.valueAsNumber);
    }

    function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
        setItemName(e.target.value);
    }

    const id = useId();

    return(
        <div className="border-2 border-grey rounded-xl p-5">

            <div className="mb-1">
                <label htmlFor={`${id}-crafting-speed`} className="mr-1">Crafting Speed</label>
                <input id={`${id}-crafting-speed`} type="number" step={0.05} onChange={handleCraftingSpeedChange} value={craftingSpeed} className="border-2 border-gray-400 rounded"></input>
            </div>
            <div className="mb-1">
                <label htmlFor={`${id}-productivity-percentage`} className="mr-1">Productivity Bonus (%)</label>
                <input id={`${id}-productivity-percentage`} type="number" onChange={handleProductivityPercentageChange} value={producivityPercentage} className="border-2 border-gray-400 rounded"></input>
            </div>
            <div className="mb-1">
                <label htmlFor={`${id}-item-craft-time`} className="mr-1">Recipe Craft Time (s)</label>
                <input id={`${id}-item-craft-time`} type="number" onChange={handleItemCraftTimeChange} value={itemCraftTime} className="border-2 border-gray-400 rounded"></input>
            </div>
            <div className="mb-1">
                <label htmlFor={`${id}-item-output-per-craft`} className="mr-1">Item output amount per craft</label>
                <input id={`${id}-item-output-per-craft`} type="number" onChange={handleItemCraftOutputAmountChange} value={itemCraftOutputAmount} className="border-2 border-gray-400 rounded"></input>
            </div>
            <div className="mb-1">
                <label htmlFor={`${id}-item-name`} className="mr-1">Item Name</label>
                <input id={`${id}-item-name`} onChange={handleNameChange} value={itemName} className="border-2 border-gray-400 rounded"></input>
            </div>
            <div className="mt-1">
                <h2 className="font-bold">{itemName} Output Rate:</h2>
                <p>{clean(outputRate)}</p>
            </div>
        </div>
    )
}