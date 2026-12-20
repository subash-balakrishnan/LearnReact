import { createContext } from "react";

// creating context
export const UserContext = createContext();

// creating provider component
function UserProvider({ children }) {
    
    const username = "shanmugam";

    return (
        <UserContext.Provider value={username}>
            {children}
        </UserContext.Provider>
    )
}
export default UserProvider;