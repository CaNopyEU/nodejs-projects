import Todos from './components/Todos/index'
import ArrayTest from './components/ArrayTest'
import {useMediaQuery} from "./hooks/useMediaQuery.tsx";
import Accordion from "./components/Accordion";
import MouseTracker from "./components/MouseTracker.tsx";
function App() {

    const isMobile = useMediaQuery('(max-width: 768px)')
    const isTablet = useMediaQuery('(min-width: 769px) and (max-width: 1024px)')
    const isDesktop = useMediaQuery('(min-width: 1025px)')

    const accordionItems = [
        {
            title: 'Accordion Title 1',
            content: 'Some accordion content 1',
        },
        {
            title: 'Accordion Title 2',
            content: 'Some accordion content 2',
        },
        {
            title: 'Accordion Title 3',
            content: 'Some accordion content 3',
        },
        {
            title: 'Accordion Title 4',
            content: 'Some accordion content 4',
        },
    ]
  return (
    <div className="flex flex-col mx-auto w-full">
        <MouseTracker
            render={({x, y}) => (
                <div>
                    Mouse position: {x}, {y}
                </div>
            )}
        />
        <ArrayTest />
        { isMobile && <p>is Mobile!!!</p> }
        { isTablet && <p>is Tablet!!!</p> }
        { isDesktop && <p>is Desktop!!!</p> }
        <Todos />
        <Accordion>
            {accordionItems.map((item, i) => (
                <Accordion.Item key={i} index={i}>
                    <Accordion.Title index={i}>
                        {item.title}
                    </Accordion.Title>
                    <Accordion.Content index={i}>
                        {item.content}
                    </Accordion.Content>
                </Accordion.Item>
            ))}
        </Accordion>
    </div>
  )
}

export default App
