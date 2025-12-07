import {useArray} from "../hooks/useArray.tsx";
import { usePrevious} from "../hooks/usePrevious.tsx";

export default function ArrayTest() {

    const { array: items, set: setItems, push: pushItem, clear, remove: removeItem, update: updateItem } = useArray<number>()
    const prevItems = usePrevious(items)
    const handleAddArray = () => setItems([1, 2, 3, 4, 5, 6])
    const handlePushRandom = () => pushItem(Math.floor(Math.random() * 100))
    const handleClearArray = () => clear()
    return (
        <div className="flex flex-col mx-auto">
            <button onClick={handleAddArray}>Set array</button>
            <button onClick={handlePushRandom}>Add random</button>
            <button onClick={handleClearArray}>Clear all</button>
            {items.map((item, i) => (
                <div className="flex gap-4" key={i}>
                    <div >{item}</div>
                    <button onClick={() => removeItem(i)}>Remove item</button>
                    <button onClick={() => updateItem(i, item * 2)}>Double item</button>
                </div>
            ))}
            <div>Number of items: {items.length}</div>
            <div>[PREVIOUS ARRAY]:
                {prevItems?.map((item, i) => (
                    <div key={i}>{item}</div>
                ))}
            </div>
        </div>
    )
}