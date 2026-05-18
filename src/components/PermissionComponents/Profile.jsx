import { useContext, useState } from "react";
import { AuthContext } from "./AuthContext";
export default function Profile() {
    const {user} = useContext(AuthContext)
    return (
        <>

            <div>Hi {user.name || "Guest"}, Welcome to new Profile</div>
        </>
    );
}