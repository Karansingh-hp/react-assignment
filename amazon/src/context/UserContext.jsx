
import { createContext } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {

    const name = 'Karan';

    return (
        <UserContext.Provider value={name}>
            {children}
        </UserContext.Provider>
    );
};

export default UserContext;
