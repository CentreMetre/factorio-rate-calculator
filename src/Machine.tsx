import { useId, useState } from "react"
import { calculateOutputRate } from "./calculators/rateCalculator";
import { clean } from "./util/numbers/formatting";


export function Machine() {

    const [name, setName] = useState<string>("Item Name");

    const [craftingSpeed, setCraftingSpeed] = useState<number>(1.25);
    const [producivityPercentage, setProductivityPercentage] = useState<number>(0);

    const [itemCraftTime, setItemCraftTime] = useState<number>(6);
    const [itemCraftOutputAmount, setItemCraftOutputAmount] = useState<number>(1);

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
        setName(e.target.value);
    }

    const id = useId();

    return(
        <div>

            <div>
                <label htmlFor={`${id}-crafting-speed`}>Crafting Speed</label>
                <input id={`${id}-crafting-speed`} type="number" step={0.05} onChange={handleCraftingSpeedChange} value={craftingSpeed}></input>
            </div>
            <div>
                <label htmlFor={`${id}-productivity-percentage`}>Productivity Bonus (%)</label>
                <input id={`${id}-productivity-percentage`} type="number" onChange={handleProductivityPercentageChange} value={producivityPercentage}></input>
            </div>
            <div>
                <label htmlFor={`${id}-item-craft-time`}>Recipe Craft Time (s)</label>
                <input id={`${id}-item-craft-time`} type="number" onChange={handleItemCraftTimeChange} value={itemCraftTime}></input>
            </div>
            <div>
                <label htmlFor={`${id}-item-output-per-craft`}>Item output amount per craft</label>
                <input id={`${id}-item-output-per-craft`} type="number" onChange={handleItemCraftOutputAmountChange} value={itemCraftOutputAmount}></input>
            </div>
            <div>
                <label htmlFor={`${id}-item-output-per-craft`}>Item Name</label>
                <input id={`${id}-item-output-per-craft`} onChange={handleNameChange} value={name}></input>
            </div>
            <div>
                <h2>{name} Output Rate:</h2>
                <p>{clean(outputRate)}</p>
            </div>
        </div>
    )
}