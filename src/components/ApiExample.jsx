import React, { useEffect, useState } from 'react'
import './ApiExample.css';

const ApiExample = () => {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState([true]);
    const [error, setError] = useState(null);

    useEffect(() => {

        async function fetchUsers() {
            // const response = await fetch("https://jsonplaceholder.typicode.com/users")
            // const data = await response.json();
            // setUsers(data);
            try {
                // const response = await fetch("https://jsonplaceholder.typicode.com/photos")
                // const response = await fetch("https://fakestoreapi.com/products")
                const response = await fetch("http://localhost:5000/pictures")
                const data = await response.json();
                setUsers(data);
            }
            catch (err) {
                // console.log("Error in fetching API: ", err);
                setError("Failed to load the data");
            }
            finally {
                setLoading(false)
            }
        }
        fetchUsers();
    }, [])

    // useEffect(() => {
    //     axios.get("https://jsonplaceholder.typicode.com/users").then((response) => {
    //         setUsers(response.data);
    //         setLoading(false);
    //     })
    //         .catch((error) => {
    //             setError("Failed to fetch data");
    //             setLoading(false);
    //         })

    // }, [])


    if (loading) return <h2>Loading...</h2>
    if (error) return <h2>{error}</h2>

    // useEffect(() => {
    //     console.log(users);
    // }, [users])


    return (
        <div className="product-container">

            {/* Mistake */}
            {/* {users.map((user) => {
                <h1>{user.username}</h1>
            })} */}


            {/* {users.length > 0 && users.map((user) => (
                // {users.map((user) => (
                <div key={user.id}>
                    <img src={user.image} alt={user.image} />
                    <h3>{user.title}</h3>
                    <h3>{user.description}</h3>
                    <h3>{user.category}</h3>
                    <h3>{user.price}</h3>
                </div>
            ))} */}

            {users.length > 0 && users.map((user) => (
                <div className="product-card" key={user.id}>

                    <img
                        src={user.image}
                        alt={user.title}
                        className="product-image"
                    />

                    <div className="product-details">
                        <h3 className="product-title">{user.title}</h3>

                        <p className="product-description">
                            {user.description}
                        </p>

                        <span className="product-category">
                            {user.category}
                        </span>

                        <h2 className="product-price">
                            ${user.price}
                        </h2>

                        <button className="product-button">
                            View Details
                        </button>
                    </div>

                </div>
            ))}

        </div>
    );

}

export default ApiExample