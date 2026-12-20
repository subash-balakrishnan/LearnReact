import React, { useLayoutEffect, useRef } from 'react'

const UseLayoutEffect = () => {

    const boxRef = useRef(null);
    useLayoutEffect(() => {
        const height = boxRef.current.offsetHeight;
        console.log("Box Height:", height);
    }, [])

    const boxStyle = {
        width: "200px",
        height: "200px",
        backgroundColor: "green"
    }
    return (
        <div>
            <h2>UseLayoutEffect</h2>
            <div ref={boxRef} style={boxStyle}></div>
        </div>
    )
}

export default UseLayoutEffect