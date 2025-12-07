import {useCallback, useState} from "react";

interface UseArrayReturn<T> {
    array: T[]
    set: (newArray: T[]) => void
    push: (element: T) => void
    remove: (index: number) => void
    update: (index: number, newElement: T) => void
    clear: () => void
}

export const useArray = <T,>(initialArray: T[] = []): UseArrayReturn<T> => {
    const [array, setArray] = useState<T[]>(initialArray)

    const push = useCallback((element: T) => {
        setArray(prevArray => [...prevArray, element])
    }, [])

    const remove = useCallback((index: number) => {
        setArray(prevArray => prevArray.filter((_, i) => i !== index))
    }, [])

    const update = useCallback((index: number, newElement: T) => {
        setArray( prevArray  => prevArray.map((item, i) => i === index ? newElement : item))
    }, [])

    const clear = useCallback(() => setArray([]), [])

    const set = useCallback((newArray: T[]) => setArray(newArray), [])

    return { array, push, remove, update, clear, set }
}