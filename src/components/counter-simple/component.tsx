import * as React from 'react';
export function CounterSimple() {
    const [count, setCount] = React.useState(0);

    const callback = React.useRef<(count: number) => void>();

    const handleIncrement = React.useCallback(async () => {
        await new Promise(resolve => setTimeout(resolve, 3_000));
        setCount(prevCount => prevCount + 1);
    }, []);

    const handleProcess = React.useCallback((count: number) => {
        console.log('Processing count', count);
    }, []);

    React.useEffect(() => {
        if (callback.current !== undefined && count >= 1) {
            callback.current(count);
            callback.current = undefined;
        }
    }, [count, handleProcess]);

    const procress = React.useCallback(() => {
        if (count < 1) {
            if (callback.current === undefined) {
                callback.current = handleProcess;
            }
        } else {
            handleProcess(count);
        }
    }, [count, handleProcess]);

    return (
        <div>
            <h2>Simple Counter</h2>
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={procress}>Process</button>
            <span>{count}</span>
        </div>
    );
}
