import { useState, useEffect, type ReactNode} from "react";

interface MouseTrackerProps {
    render: (position: {x: number, y: number}) => ReactNode
}

function MouseTracker({render}: MouseTrackerProps) {
    const [position, setPosition] = useState<{x: number, y: number}>({x: 0, y: 0});

    useEffect(() => {
        let rafId: number | null = null

        const handleMove = (e: MouseEvent) => {
            if(rafId) return
            rafId = requestAnimationFrame(() => {
                setPosition({ x: e.clientX, y: e.clientY });
                rafId = null;
            })
        }

        window.addEventListener('mousemove', handleMove);
        return () => {
            window.removeEventListener('mousemove', handleMove);
            if(rafId) cancelAnimationFrame(rafId);
        }
    }, [])

    return <>{render(position)}</>;
}

export default MouseTracker;