import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../Components/NavBar/NavBar";
import RenderTrainTicketData from "../Components/RenderTrainTicketData/RenderTrainTicketData";
import GlobalCard from "../Components/TrainListCard/TrainListCard";
import { useContext } from "react";
import { userDetails } from "../App";
import { colors } from "@mui/material";
import axios from "axios";



function LoaginPage() {

    // const [username, setusername] = useState("");

    // const [pasword, setpasword] = useState("");



    const [state, setState] = useState('login')
    const [userdetails, setUserDetails] = useState({
        username: "",
        password: ""
    })

    const [errorMessage, setErrorMessage] = useState("");
    const [isLoginedIn, setIsLoginedIn] = useState(false);

    function handleChanges(event) {
        const { name, value } = event.target
        setUserDetails((userdetails) => ({
            ...userdetails, [name]: value
        }))

    }
    useEffect(() => {
        console.log(userdetails)
    }, [userdetails])

    const navigate = useNavigate();

    async function handleLogin(e) {

        try {
            e.preventDefault();

            const response = await axios.post("http://localhost:3200/user/login", userdetails)
            console.log("response from backend", response.data)
            console.log("response jwt  token", response.data.token)
            const username = localStorage.setItem("token", response.data.token);
            console.log("response", response)
            if (response.data.success) {
                navigate('/train-search')
            } else {
                console.log("the user entered invalid credentials")
            }
            // const validUserName = "srikanth";
            // const validPassword = "test@123";
            // const getUsername = localStorage.8("username");
            // // const gettoken = localStorage.getItem("token");

            // if (userdetails.username === "" && userdetails.password === "") {
            //     setErrorMessage("plase fill these details");
            //     return;
            // }
            // if (userdetails.username === getUsername && userdetails.password === validPassword) {
            //     // const username = localStorage.setItem("username", userdetails.username);
            //     // const password = sessionStorage.setItem("password", userdetails.password)

            //     setIsLoginedIn(true);
            //     setErrorMessage("");
            //     navigate("/train-search", {
            //         state: {
            //             loggedInUser: userdetails.username
            //         },
            //         replace: true
            //     })
            // }
        }
        catch (error) {
            setErrorMessage("invalid username and pasword")
            console.log("error", error.message)
        }

        // } else {

        // }
    }

    //      const token = localStorage.getItem("username") 
    //   useEffect(() => { 
    //     if (token) navigate('/train-search') 
    //   }, []) 








    // it checks if username is available in localstorage it will directly navigate to train-search
    //The useEffect hook runs immediately when the LoginForm mounts.
    //If a token exists, it bypasses the Login form and pushes the user directly to the /book-ticket page.



    // const personalData = [{
    //     id: 1,
    //     trainName: "srikant",
    //     depature: "3:00 PM,29 Jun",
    //     arrival: "8h 35m",
    //     time: "11:35 PM,29 Jun"
    // },
    // {
    //     id: 2,
    //     trainName: "express",
    //     depature: "3:00 PM,29 Jun",
    //     arrival: "8h 35m",
    //     time: "11:35 PM,29 Jun"
    // }];

    // const {loggedinUser} = useContext(userDetails);




    return (
        <>


            <h2 style={{ color: "red" }}>{errorMessage}</h2>


            <form method="POST" onSubmit={handleLogin} className="bg-white text-gray-500 max-w-[450px] w-full mx-4 md:p-12 p-4 py-8 text-left text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10 relative left-[300px] top-[100px]">
                <h2 className="text-3xl font-bold !mb-8 text-center text-gray-800">Welcome Back</h2>

                <div className="flex items-center my-2 border bg-indigo-500/5 border-gray-500/10 rounded-3xl gap-1 pl-2 mt-5">
                    <svg width="18" height="18" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="m2.5 4.375 3.875 2.906c.667.5 1.583.5 2.25 0L12.5 4.375" stroke="#6B7280" strokeOpacity=".6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M11.875 3.125h-8.75c-.69 0-1.25.56-1.25 1.25v6.25c0 .69.56 1.25 1.25 1.25h8.75c.69 0 1.25-.56 1.25-1.25v-6.25c0-.69-.56-1.25-1.25-1.25Z" stroke="#6B7280" strokeOpacity=".6" strokeWidth="1.3" strokeLinecap="round" />
                    </svg>
                    <input className="w-full outline-none bg-transparent py-2.5" type="text" name="username" placeholder="username" onChange={handleChanges} />
                </div>
                <div className="flex items-center mt-2 mb-4 border bg-indigo-500/5 border-gray-500/10 rounded-3xl gap-1 ap-1 pl-2">
                    <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280" />
                    </svg>
                    <input className="w-full outline-none bg-transparent py-2.5" type="password" name="password" placeholder="Password" onChange={handleChanges} />
                </div>
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1">
                        <input id="checkbox" type="checkbox" />
                        <label htmlFor="checkbox">Remember me</label>
                    </div>
                    <a className="text-blue-600 underline" href="#">Forgot Password</a>
                </div>
                <button type="submit" className="w-full mb-3 bg-indigo-500 hover:bg-indigo-600/90 transition py-2.5 rounded-3xl text-white font-medium" >Log In</button>
                <p className="text-center mt-4">{state === "login" ? "Don't have an account?" : "Already have an account?"}<a href="/" className="text-blue-500 underline">Signup</a></p>
            </form>





        </>
    )
}
export default LoaginPage;