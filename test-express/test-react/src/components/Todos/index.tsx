import {useMemo} from 'react'
import TodoItem from "./item"
// import type {  RowComponentProps } from 'react-window'
// import { List } from 'react-window'
import type { Todo } from './type'
import { useFetch } from '../../hooks/useFetch'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useToggle } from '../../hooks/useToggle'
import { useVirtualScroll } from '../../hooks/useVirtualScroll'

// type RowProps = {
//     todos: Todo[];
// }

// function RowComponent({ index, style, todos }: RowComponentProps<RowProps>) {
//     return (
//         <div style={style}>
//             <TodoItem {...todos[index]} />
//         </div>
//     )
// }

function Counter() {
    const [count, setCount] = useLocalStorage('counter', 0)
    return <button onClick={() => setCount(count + 1)}>{count}</button>
}

export default function Todos() {
    const { value: isFiltered, toggle } = useToggle(false)
    const { data, loading, error } = useFetch<Todo[]>('http://localhost:3000/todos')

    const filteredTodos = useMemo(
        () => data?.filter(t => t.done === isFiltered) ?? [],
        [data, isFiltered]
    )
    const { visibleItems, totalHeight, offsetY, onScroll } = useVirtualScroll(filteredTodos.length, 50, 500)

    if (error) return <div>Error: {error.message}</div>
    if (loading) return <div>Loading...</div>
    if (!data) return <div>No data</div>

    return (
        <div className="">
            <Counter />
            <button onClick={toggle}>
                {isFiltered ? 'Show incomplete' : 'Show completed'}
            </button>
            <div
                style={{ height: '500px', overflow: 'auto' }}
                onScroll={onScroll}
            >
                <div style={{ height: totalHeight, position: 'relative' }}>
                    <div style={{ transform: `translateY(${offsetY}px)` }}>
                        {visibleItems.map(index => (
                            (<TodoItem key={index} {...filteredTodos[index]} />)
                        ))}
                    </div>
                </div>
            </div>
            {/*<List*/}
            {/*    rowComponent={RowComponent}*/}
            {/*    rowCount={filteredTodos.length}*/}
            {/*    rowHeight={40}*/}
            {/*    rowProps={{ todos: filteredTodos }}*/}
            {/*/>*/}
        </div>
    )
}

