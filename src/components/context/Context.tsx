import React, {
    FC,
    createContext,
    memo,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';

type TestContextType = {
    count1: number;
    count2: number;
    incrementCount1: () => void;
    incrementCount2: () => void;
};

const TestContext = createContext<TestContextType>({
    count1: 0,
    count2: 0,
    incrementCount1: () => {},
    incrementCount2: () => {},
});

const useTestContext = () => {
    const context = useContext(TestContext);
    if (!context) {
        throw new Error(
            'useTestContext must be used within a TestContext.Provider',
        );
    }
    return context;
};

const useContextInitializer = () => {
    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);
    const incrementCount1 = useCallback(() => setCount1(prev => prev + 1), []);
    const incrementCount2 = useCallback(() => setCount2(prev => prev + 1), []);
    return {
        count1,
        count2,
        incrementCount1,
        incrementCount2,
    };
};

export const Context: FC = () => {
    const context = useContextInitializer();

    return (
        <TestContext.Provider value={context}>
            <div>
                <h2>Test Context</h2>
                <Count1 />
                <Count2 />
                <IncrementCount1Button />
                <IncrementCount2Button />
            </div>
        </TestContext.Provider>
    );
};

const Count1 = memo(() => {
    const { count1 } = useTestContext();
    console.log('Count1 rendered', count1);

    return <div>Count 1: {count1}</div>;
});

const Count2 = memo(
    () => {
        const count2 = useContextSelector(context => context.count2);

        console.log('Count2 rendered', count2);

        return <div>Count 2: {count2}</div>;
    },
    () => true,
); // Always return true to prevent re-renders

const IncrementCount1Button = memo(() => {
    const { incrementCount1 } = useTestContext();

    console.log('IncrementCount1Button rendered');

    return <button onClick={incrementCount1}>Increment Count 1</button>;
});
const IncrementCount2Button = memo(() => {
    const { incrementCount2 } = useTestContext();

    console.log('IncrementCount2Button rendered');

    return <button onClick={incrementCount2}>Increment Count 2</button>;
});

const useContextSelector = <R,>(
    selector: (context: TestContextType) => R,
): R => {
    const context = useContext(TestContext);
    if (!context) {
        throw new Error(
            'useContextSelector must be used within a TestContext.Provider',
        );
    }
    const [value, setValue] = useState(selector(context));
    const valueRef = useRef(value);

    useEffect(() => {
        console.log('useContextSelector effect', context);
        const newValue = selector(context);
        if (newValue !== valueRef.current) {
            console.log(
                'Updating value from',
                valueRef.current,
                'to',
                newValue,
            );
            setValue(newValue);
            valueRef.current = newValue;
        }
    }, [context, selector]);

    useEffect(() => {
        console.log('value changed', value);
    }, [value]);

    return value;
};
