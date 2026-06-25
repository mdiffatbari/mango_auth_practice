// import React from 'react';

import { use } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Navigate, useLocation } from "react-router";


const PrivateRoutes = ({ children }) => {

    const { user, loading } = use(AuthContext);
    console.log("p", user)

    const location = useLocation();
    console.log(location)

    if(loading){
        return <div className="flex items-center justify-center p-50"><span className="loading loading-infinity loading-xl w-40 bg-amber-900"></span></div>
    }

    if (!user){
        return <Navigate to="/login" state={location?.pathname}></Navigate>
    }

    return children;
};

export default PrivateRoutes;