import React, { useContext } from 'react';
import { UserContext } from './UserContext';

const GrandChild = (props) => {
    
    const username = useContext(UserContext);

    return (
        <div>
            GrandChild  - {username}
        </div>
    )
}

export default GrandChild