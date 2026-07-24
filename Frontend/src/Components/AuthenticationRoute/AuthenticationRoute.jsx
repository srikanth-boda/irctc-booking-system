import { Navigate, Outlet } from "react-router-dom";



const AutheticationRoute = ({ children }) => {
    const getUsername = localStorage.getItem("username");
    const gettoken = localStorage.getItem("token")

    //   if (!token) { 
    //       return <Navigate to="/" replace />; 
    //   } 

    return getUsername && gettoken ? <Outlet /> : <Navigate to="/" replace />;
};

export default AutheticationRoute; 