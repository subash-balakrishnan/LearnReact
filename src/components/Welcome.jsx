
import React from 'react';

// const Welcome = (props) => {

//     return (
//         <div>
//             <h2>Welcome {props.name}</h2>

//             <p>
//                 <h3>Are you a Student ? </h3>
//                 {props.isStudent ? ' Yes' : ' No'}
//             </p>

//         </div>
//     );
// };

const Welcome = ({ name, age = "No age mentioned" }) => {
    return (
        <div className='welcome'>Welcome to shopping</div>
    )
}

export default Welcome;
