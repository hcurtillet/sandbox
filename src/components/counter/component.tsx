import { memo, useCallback, useState } from 'react';

export const Counter = () => {
    const [count, setCount] = useState(0);
    const [count2, setCount2] = useState(0);
    console.log('Counter render', count, count2);

    const handleIncrement = () => {
        console.log('handleIncrement called', count);
        setCount(count + 1);
    };

    const handleIncrement2 = useCallback(() => {
        setCount2(prev => prev + 1);
    }, []);

    return (
        <div>
            <h1>Counter</h1>
            <div>
                <Button1 text="Increment" onClick={handleIncrement} />
                <span>{count}</span>
            </div>
            <div>
                <Button2
                    text="Increment 2"
                    onClick={handleIncrement2}
                    value={count}
                />
                <span>{count2}</span>
            </div>
        </div>
    );
};

interface ButtonProps {
    text: string;
    onClick: () => void;
    value?: number;
}

const Button1 = memo(
    ({ text, onClick, value }: ButtonProps) => {
        console.log('Button1', text);
        return (
            <button onClick={onClick}>
                {text} - {value}
            </button>
        );
    },
    (prevProps, nextProps) => {
        // Only re-render if the value has changed
        return true;
    },
);

const Button2 = memo(({ text, onClick, value }: ButtonProps) => {
    console.log('Button2', text);
    return (
        <button onClick={onClick}>
            {text} - {value}
        </button>
    );
});
