import React, { useRef } from 'react'

const UseRefExample = () => {

    const inputRef = useRef(null);
    const flag = useRef(false);
    const handleClick = () => {
        // console.log(inputRef);
        inputRef.current.focus();
        flag.current = true;
        console.log(flag);

    }

    return (
        <div>
            <h2>Use Ref</h2>

            <input ref={inputRef} type='text' placeholder='Enter name' />
            <button onClick={handleClick}>Focus Input</button>
            {flag.current && <h2>Welcome</h2>}
        </div>

    )
}

export default UseRefExample