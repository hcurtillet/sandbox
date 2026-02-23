import * as React from 'react';
export function RefTest() {
    const ref = React.useRef<number>(0);
    const [state, setState] = React.useState<number>(0);
    const increment = React.useCallback(() => {
        ref.current += 1;
        setState(prev => prev + 1);
    }, []);

    return (
        <div>
            <IncrementButton increment={increment} />
            <p>Current count: {ref.current}</p>
            <DisplayMemo count={ref.current} id={1} />
            <DisplayMemo count={state} id={2} />
            <DisplayMemo count={0} id={3} />
            <RefDisplayMemo countRef={ref} id={4} />
            <RefDisplay countRef={ref} id={5} />
        </div>
    );
}

interface IncrementButtonProps {
    increment: () => void;
}

function IncrementButton({ increment }: IncrementButtonProps) {
    return <button onClick={increment}>Increment</button>;
}

interface DisplayProps {
    count: number;
    id: number;
}

function Display({ count, id }: DisplayProps) {
    console.log(`Rendering Display: ${id}`);
    return (
        <p>
            Current count: {count}, ID: {id}
        </p>
    );
}

interface RefDisplayProps {
    countRef: React.RefObject<number>;
    id: number;
}

const RefDisplay = React.forwardRef<HTMLDivElement, RefDisplayProps>(
    ({ countRef, id }, ref) => {
        console.log(`Rendering RefDisplay: ${id}`);
        return (
            <div ref={ref}>
                Current count (ref): {countRef.current}, ID: {id}
            </div>
        );
    },
);

const DisplayMemo = React.memo(Display);

const RefDisplayMemo = React.memo(RefDisplay);
