import React from 'react'

const ListAndKeysExample = () => {
    const fruits = ["apple", "orange", "Mango", "grapes", "Pineapple"];
    const employees = [
        { id: 101, name: "Kannan" },
        { id: 102, name: "Murugan" },
        { id: 103, name: "Subash" },
        { id: 104, name: "Arun" }
    ];
    return (
        <div>
            {/* {fruits[0]}<br></br>
            {fruits[1]}<br></br>
            {fruits[2]}<br></br>
            {fruits[3]}<br></br>
            {fruits[4]}<br></br> */}
            {
                fruits.map((fruit, index, allFruits) => {
                    return (
                        // <div>
                        //     <h3>{fruit} - {index} - {allFruits}</h3>
                        // </div>

                        <div key={index} >
                            <h3>{fruit} - {index} - {allFruits}</h3>
                        </div>
                    )
                })
            }

            {
                <div>
                    <h2>Employee List</h2>

                    {employees.map((employee) => (
                        <h3 key={employee.id}>
                            {employee.name}
                        </h3>
                    ))}

                </div>
            }


        </div>
    )

}

export default ListAndKeysExample