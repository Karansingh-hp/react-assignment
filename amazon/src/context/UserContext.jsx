import { createContext, useState } from "react";


const UserContext = createContext()


export function UserProvider({ children }) {


    const [lightMode, setLightMode] = useState(true)

   const user ={
        userName : 'karan'


   }


    const toggelMode = () => {
        setLightMode(!lightMode)
    }



    return (
        <UserContext.Provider value={{  toggelMode, lightMode, setLightMode, user }}>
            {children}
        </UserContext.Provider>
    )



}



export default UserContext