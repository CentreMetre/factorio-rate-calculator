import { useState } from "react";
import { calculateMachinesRequiredForRate } from "./calculators/machineCalcualtor";
import { clean, roundMachines } from "./util/numbers/formatting";


export function TargetOutput({machineOutputRate}: {machineOutputRate: number}) {

    const [targetOutput, setTargetOutput] = useState(0);

    let machinesRequired = calculateMachinesRequiredForRate(machineOutputRate, targetOutput);

    function handleTargetOutputChange(e: React.ChangeEvent<HTMLInputElement>) {
        setTargetOutput(e.target.valueAsNumber);
    }

    return (
        <>
            <h2 className="text-2xl font-bold">Target Output Rate</h2>
            <div className="flex flex-row gap-1">
                For an output of<input className="border-2 border-gray-400 rounded w-[7ch]" type="number" min={0} onChange={handleTargetOutputChange} value={targetOutput}/>per second,<span className="font-bold">{clean(machinesRequired)} ({clean(roundMachines(machinesRequired))})</span>machines are needed
            </div>
        </>
    )
}