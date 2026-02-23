import React from 'react';
import { createStore, useStore } from 'zustand';

export function ContextTest() {
    return (
        <div>
            <h1>Context Test</h1>

            <NumberInputMemo />
            <TextInputMemo />
            <EmptyComponent />
        </div>
    );
}

type ContextType = {
    a: number;
    b: string;
    setA: React.Dispatch<React.SetStateAction<number>>;
    setB: React.Dispatch<React.SetStateAction<string>>;
};

const Context = React.createContext<ContextType>({
    a: 0,
    b: '',
    setA: () => {},
    setB: () => {},
});

interface StoreType {
    a: number;
    b: string;
    setA: (a: number) => void;
    setB: (b: string) => void;
}

const store = createStore<ContextType>()(set => ({
    a: 0,
    b: '',
    setA: a => {
        set(state => (typeof a === 'function' ? { a: a(state.a) } : { a }));
    },
    setB: b => {
        set(state => (typeof b === 'function' ? { b: b(state.b) } : { b }));
    },
}));

function useContextValue() {
    const context = React.useContext(Context);
    if (!context) {
        throw new Error(
            'useContextValue must be used within a ContextProvider',
        );
    }
    return context;
}

function useContextInit() {
    const [a, setA] = React.useState<number>(0);
    const [b, setB] = React.useState<string>('');
    return { a, b, setA, setB };
}

function ContextProvider({ children }: { children: React.ReactNode }) {
    const contextValue = useContextInit();
    return <Context.Provider value={contextValue}>{children}</Context.Provider>;
}

function NumberInput() {
    const a = useStore(store, state => state.a);
    const setA = useStore(store, state => state.setA);
    console.log('NumberInput rendered');
    return (
        <input
            type="number"
            value={a}
            onChange={e => setA(Number(e.target.value))}
        />
    );
}

const NumberInputMemo = React.memo(NumberInput);

function TextInput() {
    const { b, setB } = useStore(store, state => ({
        b: state.b,
        setB: state.setB,
    }));
    console.log('TextInput rendered');
    return <input type="text" value={b} onChange={e => setB(e.target.value)} />;
}

const TextInputMemo = React.memo(TextInput);

function EmptyComponent() {
    console.log('EmptyComponent rendered');
    return (
        <div>
            <p>This is an empty component</p>
        </div>
    );
}

const EmptyComponentMemo = React.memo(EmptyComponent);
