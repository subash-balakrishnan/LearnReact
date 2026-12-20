
import React, { useState } from 'react';

const Counter = () => {

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    const reset = () => {
        setCount(0);
    };

    return (
        <div>
            <h2>React Counter Application</h2>
            <h1>Count: {count}</h1>
            <button onClick={increment}>Increment +</button>
            <button onClick={decrement}>Decrement -</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
};

export default Counter;
