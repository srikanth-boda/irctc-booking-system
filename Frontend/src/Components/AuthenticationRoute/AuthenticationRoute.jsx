import { Navigate, Outlet } from "react-router-dom";



const AutheticationRoute = ({ children }) => {
    // const getUsername = localStorage.getItem("username");
    const token = localStorage.getItem("token")
console.log("this is authenticated token for route",token)
    //   if (!token) { 
    //       return <Navigate to="/" replace />; 
    //   } 

    return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default AutheticationRoute; 