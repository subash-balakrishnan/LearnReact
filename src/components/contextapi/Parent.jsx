import React, { useContext } from 'react'
import Child from './Child'
import { UserContext } from './UserContext'

const Parent = (props) => {
    
    const username = useContext(UserContext);
    return (
        <div>Parent - {username}
            {/* <Child name={props.name} /> */}
            <Child />
        </div>
    )
}

export default Parent