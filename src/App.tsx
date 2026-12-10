import { useId, useState } from 'react';
import './App.css'
import { Machine, type machineProps } from './Machine'

const defaultMachine: machineProps = {
    craftingSpeed: 1.25,
    producivityPercentage: 0,
    itemCraftTime: 6,
    itemCraftOutputAmount: 1,
    itemName: "Item Name"
        
}

function App() {

    const [machines, setMachines] = useState<machineProps[]>([defaultMachine]);

    function addMachine() {
        setMachines(m => [...m, defaultMachine])
    }

    function deleteMachine(index: number) {
        setMachines(machines.filter((_, i) => i !== index))
    }

    if (machines.length === 0) {
        addMachine()
    }

    return (
        <>
            <h1 className="text-3xl font-bold">Factorio Rate Calc</h1>

            <div className="ml-4 mr-4 mb-5">
                {machines.map((m, i) => (
                    <div className="flex flex-col gap-0.5 mb-5">
                        <Machine key={crypto.randomUUID()}
                            itemName={m.itemName}
                            producivityPercentage={m.producivityPercentage}
                            itemCraftTime={m.itemCraftTime}
                            itemCraftOutputAmount={m.itemCraftOutputAmount}
                            craftingSpeed={m.craftingSpeed}
                        ></Machine>
                        <button className="bg-red-500 rounded self-start p-1" onClick={() => deleteMachine(i)}>Delete Machine</button>
                    </div>
                ))}
            </div>

            <button onClick={addMachine} className="bg-green-500 rounded">Add machine</button>
        </>
    )
}

export default App
