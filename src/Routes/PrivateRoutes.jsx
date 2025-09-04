import { useContext } from "react";
import { AuthContext } from "../Providers/AuthProvider";
import { Form, Navigate, useLocation } from "react-router";

const PrivateRoutes = ({children}) => {
    const {user} = useContext(AuthContext);
    const location = useLocation();
    if (user){
        return children;
    }
    return <Navigate to={'/log-in'} state={{Form:location}} replace></Navigate>
};

export default PrivateRoutes;