import { useEffect, useState } from "react";
import { validate } from "../../Components/ReusableComponents/signupvalidation";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function SignUp() {

    const [state, setState] = useState('signup')
    const [userdetails, setUserDetails] = useState({
        email: "",
        username: "",
        password: ""
    })


    const [errors, setErrors] = useState({});
    const [isLoginedIn, setIsLoginedIn] = useState(false);

    function handleChanges(event) {
        const { name, value } = event.target
        setUserDetails((userdetails) => ({
            ...userdetails, [name]: value
        }))
    }

    useEffect(() => {
        console.log("userdetails", userdetails)
    }, [userdetails])


    const navigate = useNavigate()



    async function handlesignup() {

        const isvalid = validate(userdetails)


        if (Object.keys(isvalid).length > 0) {
            setErrors(isvalid)
            return;

        }


        try {

            const response = await axios.post("http://localhost:3200/user/register", userdetails);
            console.log("data", response.data);
            // navigate('/')
            const username = localStorage.setItem("username", userdetails.username)
            const token = localStorage.setItem("token", "token_17")


            setErrors({})
            console.log("Form Submitted", userdetails)
            navigate('/login')


        } catch (error) {
            console.log("error", error.message)
        }


    }

    console.log("errors", errors)






    return (

        <>
            <div method="POST" className="bg-white text-gray-500 max-w-[350px] w-full mx-4 md:p-8 !pt-4 py-8 text-left text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10 relative left-[350px] top-[70px]">
                {/* <form method="POST" onSubmit={handlesignup} className="bg-white text-gray-500 max-w-[350px] w-full mx-4 md:p-8 !pt-4 py-8 text-left text-sm rounded-xl shadow-[0px_0px_10px_0px] shadow-black/10 relative left-[350px] top-[70px]"> */}
                <h2 className="text-3xl font-bold !mb-4 text-center text-gray-800">SignUp</h2>
                <div className="flex items-center mt-2 mb-2 border bg-indigo-500/5 border-gray-500/10 rounded-3xl gap-1 ap-1 pl-2">
                    <input className="w-full outline-none bg-transparent py-2.5" type="email" name="email" placeholder="email" onChange={handleChanges} />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.email}
                        </p>)}
                </div>

                <div className="flex items-center my-2 border bg-indigo-500/5 border-gray-500/10 rounded-3xl gap-1 pl-2 mt-2">
                    <input className="w-full outline-none bg-transparent py-2.5" type="text" name="username" placeholder="username" onChange={handleChanges} />
                    {errors.username && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.username}
                        </p>)}
                </div>

                <div className="flex items-center mt-2 mb-4 border bg-indigo-500/5 border-gray-500/10 rounded-3xl gap-1 ap-1 pl-2">
                    <input className="w-full outline-none bg-transparent py-2.5" type="password" name="password" placeholder="Password" onChange={handleChanges} />
                    {errors.password && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.password}
                        </p>)}
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1">
                        <input id="checkbox" type="checkbox" />
                        <label htmlFor="checkbox">Remember me</label>
                    </div>
                    {/* <a className="text-blue-600 underline" href="#">Forgot Password</a> */}
                </div>

                <button type="submit" className="w-full mb-3 bg-indigo-500 hover:bg-indigo-600/90 transition py-2.5 rounded-3xl text-white font-medium"
                    onClick={handlesignup} >Sign up</button>
                <p className="text-center mt-4">{state === "login" ? "Don't have an account?" : "Already have an account?"}<a href="/login" className="text-blue-500 underline">login</a></p>
                {/* </form> */}


            </div>

        </>
    )
}
export default SignUp;