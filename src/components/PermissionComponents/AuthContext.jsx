import { use } from "react";
import {  createContext, useContext, useState } from "react";

const AuthContext = createContext();

export default function AuthProvider({children}) {
    const {user, setUser} = useState({
        name: "Nahid",
        role: "admin"
    })
    return( 
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    )
}

export const userAuth = () => useContext(AuthContext)