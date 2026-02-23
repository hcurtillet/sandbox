import { useCounterReducer } from './hooks';
import style from './styles.module.css';

export function CounterReducer() {
    const {
        count,
        incrementationCount,
        decrementationCount,
        handleDecrement,
        handleIncrement,
        handleReset,
        countClassName,
        decrementClassName,
        incrementClassName,
    } = useCounterReducer();
    return (
        <div className={style.container}>
            Counter Reducer
            <h2 className={countClassName}>Count: {count}</h2>
            <h3 className={incrementClassName}>
                Incrementation Count: {incrementationCount}
            </h3>
            <h3 className={decrementClassName}>
                Decrementation Count: {decrementationCount}
            </h3>
            <button onClick={handleIncrement(1)}>Increment</button>
            <button onClick={handleDecrement(1)}>Decrement</button>
            <button onClick={handleIncrement(5)}>Increment by 5</button>
            <button onClick={handleDecrement(5)}>Decrement by 5</button>
            <button onClick={handleReset}>Reset</button>
        </div>
    );
}
