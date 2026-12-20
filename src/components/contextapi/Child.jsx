import React, { useContext } from 'react'
import GrandChild from './GrandChild'
import { UserContext } from './UserContext'

const Child = () => {

    const username = useContext(UserContext);

    return (
        <div>Child - {username}
            {/* <GrandChild name={props.name} /> */}
            <GrandChild />
        </div>
    )
}

export default Child