import {useCallback, useState} from "react";

interface UseToggleReturn {
    value: boolean
    toggle: () => void
    setTrue: () => void
    setFalse: () => void
}

export const useToggle = (initialValue = false): UseToggleReturn => {
    const [value, setValue] = useState(initialValue)

    const toggle = useCallback(() => {
        setValue(v => !v)
    }, [])

    const setTrue = useCallback(() => setValue(true), [])
    const setFalse = useCallback(() => setValue(false), [])

    return {value, toggle, setTrue, setFalse}

}