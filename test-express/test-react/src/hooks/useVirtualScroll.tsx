import { useState } from 'react';

export const useVirtualScroll = (
    itemCount: number,
    itemHeight: number,
    containerHeight: number
) => {
    const [scrollTop, setScrollTop] = useState(0);

    const startIndex = Math.floor(scrollTop / itemHeight)
    const endIndex = Math.min(
        itemCount - 1,
        Math.ceil((scrollTop + containerHeight) / itemHeight)
    )

    const visibleItems = Array.from(
        { length: endIndex - startIndex + 1 },
        (_, i) => startIndex + i
    )

    const totalHeight = itemCount * itemHeight
    const offsetY = startIndex * itemHeight

    return {
        visibleItems,
        totalHeight,
        offsetY,
        onScroll: (e: React.UIEvent<HTMLDivElement>) => {
            setScrollTop(e.currentTarget.scrollTop)
        }
    }
}
