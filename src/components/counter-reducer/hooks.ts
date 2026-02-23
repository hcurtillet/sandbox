import { useMemo, useReducer } from 'react';
import { INITIAL_STATE } from './constants';
import { reducer } from './helpers';
import { ReducerType } from './types';
import style from './styles.module.css';

export const useCounterReducer = () => {
    const [{ count, incrementationCount, decrementationCount }, dispatch] =
        useReducer<ReducerType>(reducer, INITIAL_STATE);
    const handleIncrement =
        (payload: number = 1) =>
        () => {
            dispatch({ type: 'increment', payload });
        };

    const handleDecrement =
        (payload: number = 1) =>
        () => {
            dispatch({ type: 'decrement', payload });
        };

    const handleReset = () => {
        dispatch({ type: 'reset' });
    };

    const { countClassName, incrementClassName, decrementClassName } =
        useMemo(() => {
            const data = {
                countClassName:
                    style.count +
                    (count > 0
                        ? ' ' + style.positive
                        : count < 0
                          ? ' ' + style.negative
                          : ''),
                incrementClassName:
                    style.count +
                    ' ' +
                    (incrementationCount > 5 ? style.highlight : style.low),
                decrementClassName:
                    style.count +
                    ' ' +
                    (decrementationCount > 5 ? style.highlight : style.low),
            };
            return data;
        }, [count, decrementationCount, incrementationCount]);

    return {
        count,
        incrementationCount,
        decrementationCount,
        handleIncrement,
        handleDecrement,
        handleReset,
        countClassName,
        incrementClassName,
        decrementClassName,
    };
};
