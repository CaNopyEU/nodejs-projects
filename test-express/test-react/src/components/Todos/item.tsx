import type { Todo } from './type'
import { useState, useRef, useEffect, useCallback, memo } from 'react'
function TodoItem({ name, done }: Todo) {
    const inputRef = useRef<HTMLInputElement>(null)

    const [editing, setEditing] = useState(false)

    useEffect(() => {
        if(editing && inputRef.current) {
            inputRef.current.focus()
        }
    }, [editing]);

    const handleClick = useCallback(() => {
        setEditing(true)
    }, [])

    const handleBlur = useCallback(() => {
        setEditing(false)
    }, [])

    return (
        <li onClick={handleClick} className={'flex flex-col justify-center'} >
            {editing ? (
                <label htmlFor={name}><input ref={inputRef} name={name} defaultValue={name} onBlur={handleBlur} /></label>
            ) : (
                <div>{done ? `[x]` : `[  ]`} {name}</div>
            )}
        </li>

    )
}

export default memo(TodoItem)