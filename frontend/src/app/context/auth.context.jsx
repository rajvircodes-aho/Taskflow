"use client";

import { createContext, useState, useEffect } from "react";
import socket from "../socket/socket";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const [notifications, setNotifications] = useState([]);


    console.log(user);


    useEffect(() => {

        if (user?.id) {

            socket.connect();


            // join personal user room
            socket.emit(
                "registerUser",
                user.id
            );


            console.log(
                "Registered socket user:",
                user.id
            );


            // New invitation received
            socket.on(
                "newInvitation",
                (invitation) => {

                    console.log(
                        "New invitation:",
                        invitation
                    );


                    setNotifications((prev) => [
                        ...prev,
                        {
                            type: "invitation",
                            data: invitation
                        }
                    ]);

                }
            );


            // Someone declined your invitation
            socket.on(
                "invitationDeclined",
                (invitation) => {

                    console.log(
                        "Invitation declined:",
                        invitation
                    );


                    setNotifications((prev) => [
                        ...prev,
                        {
                            type: "declined",
                            data: invitation
                        }
                    ]);

                }
            );


            // You cancelled an invitation
            socket.on(
                "invitationCancelled",
                (invitationId) => {

                    console.log(
                        "Invitation cancelled:",
                        invitationId
                    );


                    setNotifications((prev) => [
                        ...prev,
                        {
                            type: "cancelled",
                            data: invitationId
                        }
                    ]);

                }
            );


        }


        return () => {

            socket.off("newInvitation");
            socket.off("invitationDeclined");
            socket.off("invitationCancelled");

        };


    }, [user]);


    return (
        <AuthContext.Provider 
            value={{
                user,
                setUser,
                loading,
                setLoading,
                notifications,
                setNotifications
            }}
        >
            {children}
        </AuthContext.Provider>
    );

};