import React, { useState } from 'react'

const ConditionalRendering = () => {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // JS function so it should be return outside main return
    // if (isLoggedIn) {
    //     return <h1 style={{ color: "green" }} >Logged In successful</h1>
    // }
    // else {
    //     return <h1 style={{ color: "red" }}>Failed to Login</h1>
    // }

    return (
        <>
            {/* {isLoggedIn && <h1 style={{ color: "green" }} >Logged In successful</h1>} */}
            {isLoggedIn ? <h1 style={{ color: "green" }} >Logged In successful</h1> : <h1 style={{ color: "red" }}>Failed to Login</h1>}
        </>
    )
}

export default ConditionalRendering