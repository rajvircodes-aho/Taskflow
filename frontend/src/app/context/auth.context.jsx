"use client";

import { createContext, useState, useEffect } from "react";
import socket from "../socket/socket"; 


export const AuthContext = createContext();


export const AuthProvider = ({ children }) => { 

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

console.log(user);
useEffect(() => {

    if(user?.id){

        socket.connect();

        socket.emit(
            "registerUser",
            user.id
        );

        console.log(
            "Registered socket user:",
            user.id
        );

    }

}, [user]);


    return (
        <AuthContext.Provider 
            value={{
                user,
                setUser,
                loading,
                setLoading
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};