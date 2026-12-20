import React, { useReducer } from 'react'

const initialState = {
    balance: 1000
}

function reducer(state, action) {
    switch (action.type) {
        case 'DEPOSIT':
            return {
                balance: state.balance + 500
            }
        case 'WITHDRAW':
            return {
                balance: state.balance - 500
            }
        case 'RESET':
            return initialState;
        default:
            return state;
    }

}

const UseReducerHook = () => {

    const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <div>
            <h2>Bank Application </h2>
            <h2>Balance: ${state.balance} </h2>
            <button onClick={() => dispatch({ type: 'DEPOSIT' })}>Deposit: 500 </button>
            <button onClick={() => dispatch({ type: 'WITHDRAW' })}>Withdraw: 500 </button>
            <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>

        </div>
    )
}

export default UseReducerHook