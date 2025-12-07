import {createContext, useState, type ReactNode, useContext, useMemo} from "react";

interface AccordionContextValue {
    openIndex: number | null
    setOpenIndex: (index: number | null) => void
}

const AccordionContext = createContext<AccordionContextValue | null>(null)

export default function Accordion({children}: { children: ReactNode }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const value = useMemo(
        () => ({ openIndex, setOpenIndex }),
        [openIndex]
    )
    return (
        <AccordionContext.Provider value={value}>
            <div className="accordion">{children}</div>
        </AccordionContext.Provider>
    )
}

function AccordionItem({ index, children }: {index: number, children: ReactNode}) {
    const context = useContext(AccordionContext);
    if(!context) throw new Error("AccordionItem must be inside Accordion");

    const isOpen = context.openIndex === index;

    return <div className={`accordion-item ${isOpen ? 'open' : ''}`}>{children}</div>
}

function AccordionTitle({index, children}: {index: number, children: ReactNode}) {
    const context = useContext(AccordionContext);
    if(!context) throw new Error("AccordionTitle must be inside Accordion");
    const isOpen = context.openIndex === index

    return (
        <button
            onClick={() => context.setOpenIndex(isOpen ? null : index)}
            aria-expanded={isOpen}
            aria-controls={`accordion-content-${index}`}
        >
            {children}
        </button>
    )
}

function AccordionContent({index, children}: {index: number, children: ReactNode}) {
    const context = useContext(AccordionContext);
    if(!context) throw new Error("AccordionContent must be inside Accordion");

    if(context.openIndex !== index) return null
    return (
        <div
            id={`accordion-content-${index}`}
            role="region"
            className="accordion-content"
        >
            {children}
        </div>
    )
}

Accordion.Item = AccordionItem;
Accordion.Title = AccordionTitle;
Accordion.Content = AccordionContent

