import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { applyStyles } from './helpers';

export function Layout() {
    const [key, setKey] = useState<string>('');

    const generateKey = () => {
        setKey(
            new Date().getMilliseconds().toString() + Math.random().toString(),
        );
    };

    return (
        <div key={key}>
            <h2>Layout Component</h2>
            <LayoutWithUseEffect />
            <LayoutWithUseLayoutEffect />
            <button onClick={generateKey}>Regenerate Key</button>
        </div>
    );
}

function LayoutWithUseEffect() {
    const divRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (divRef.current) {
            applyStyles(divRef, {
                top: '50px',
                left: '50px',
                backgroundColor: 'lightgray',
            });
        }
    }, []);

    console.log('Render LayoutWithUseEffect');

    return <div ref={divRef}>Layout with useEffect</div>;
}
function LayoutWithUseLayoutEffect() {
    const divRef = useRef<HTMLDivElement>(null);

    console.log('Render LayoutWithUseLayoutEffect');

    useLayoutEffect(() => {
        if (divRef.current) {
            applyStyles(divRef, {
                top: '150px',
                left: '150px',
                backgroundColor: 'lightblue',
            });
        }
    }, []);

    return <div ref={divRef}>Layout with useLayoutEffect</div>;
}
