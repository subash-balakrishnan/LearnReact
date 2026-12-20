import React, { useMemo, useState } from 'react'

const UseMemoExample = () => {
    const [count, setCount] = useState(0);
    const [number, setNumber] = useState(0);

    // const expensiveCalculation = () => {
    //     console.log("Calculation Running");
    //     let result = 0;
    //     for (let i = 0; i < 10000000; i++) {
    //         result += number;
    //     }
    //     return result;
    // }

    // const result = expensiveCalculation();

    const result = useMemo(() => {
        console.log("Calculation Running");
        let result = 0;
        for (let i = 0; i < 10000000; i++) {
            result += number;
        }
        return result;
    }, [number]);

    return (
        <div>
            <h2>Count: {count} </h2>
            <button onClick={() => setCount(count + 1)}>Increase count</button>
            <h2>Number: {number} </h2>
            <button onClick={() => setNumber(number + 1)}>Increase Number</button>
            <h4>Result: {result}</h4>

        </div>
    )
}

export default UseMemoExample