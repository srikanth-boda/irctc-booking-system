import { Link, useNavigate } from "react-router-dom";
import React from "react";
import { useLocation } from "react-router-dom";
import CustomTextInput from "../CoustomTextInput/CustomTextInput";


function NavBar () {


    const location = useLocation();

    const loggedinUser = localStorage.getItem("username");
    console.log("loggedinUser", loggedinUser)

    const navigate = useNavigate();


    function logoutaction(){
      localStorage.removeItem("username") 
      navigate('/')
    }
 

    return (
        <>
        <h3>{loggedinUser}</h3>
        
         
               <button onClick={logoutaction} className="border border-gray-300 relative" >LogOut</button>
        </>
    ) 
}

export default NavBar;