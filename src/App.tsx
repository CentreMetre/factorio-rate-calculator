import { useState } from 'react';
import './App.css'
import { Machine, type machineProps } from './Machine'

function App() {

    const [machines, setMachines] = useState<machineProps[]>([]);

    function addMachine() {
        setMachines(m => [...m, {craftingSpeed: 1.25,
        producivityPercentage: 0,
        itemCraftTime: 6,
        itemCraftOutputAmount: 1,
        itemName: "Item Name"
        }])
    }

    return (
        <>
            <h1 className="text-3xl font-bold">Factorio Rate Calc</h1>

            <div>
                {machines.map((m, i) => (
                    <Machine key={i}
                        itemName={m.itemName}
                        producivityPercentage={m.producivityPercentage}
                        itemCraftTime={m.itemCraftTime}
                        itemCraftOutputAmount={m.itemCraftOutputAmount}
                        craftingSpeed={m.craftingSpeed}
                    ></Machine>
                ))}
            </div>

            <button onClick={addMachine}>Add machine</button>
        </>
    )
}

export default App
