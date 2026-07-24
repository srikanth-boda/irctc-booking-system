import { srRS } from "@mui/material/locale";
import axios from "axios";
import { useState, useSyncExternalStore } from "react";
import { useDispatch, useSelector } from "react-redux";
import { adddata } from "../../Redux/Reducers/trainSearchSlice";


function Promises() {




const dispatch = useDispatch();
const dataslice = useSelector((state)=>state.traindata.data)
const [loading, setLoading ] = useState(false)
const [data, updatedData] = useState([])
console.log("data of userdetails", data);

   const BASE_URL = "https://jsonplaceholder.typicode.com/todos";

   ///Get Data
async function getdata() {
    setLoading(true)
    try{
        const response = await axios.get("https://jsonplaceholder.typicode.com/todos")
        console.log(response.data)
        
        const user = await response.data[0].completed
        console.log("this is complted detials", user)
        updatedData(response.data)
        dispatch(adddata(response.data))

    }
    catch(error){
        console.log(error)
    }finally{
        setLoading(false)
    }
}
  
///post data
async function postData() {
    setLoading(true)
    try{
        const response = await axios.post(BASE_URL,{userId:1,id:1,title:'srikanth', isCourseCompleted: true})
console.log("post success",response.data)
    }catch(error){
        console.log("post failed",error.message)
    }finally{
        setLoading(false)
    }
}


async function updateData() {
    setLoading(true)

    try{
setLoading(true)

        const response = await axios.put(BASE_URL+"/3",{userId:1,id:3,title:'srikanth sharma', isCourseCompleted: false})
        console.log("updated data",response.data);
    }catch(error){
console.log(err.message)
    }finally{
        setLoading(false)
    }
}

async function deletedata() {
     setLoading(true)
    //    await new Promise(resolve => setTimeout(resolve, 3000));
    try{
        const response = await axios.delete(BASE_URL+"")
        console.log("deleted data",response.data);
    }catch(error){
console.log("delete got failed",err.message)
    }finally{
        setLoading(false)
    }
}

    return (

        <>
{dataslice.map((ele,index)=>{
    return(
        
        <div key={index}>{ele.id}</div>
        // console.log({ele.completed})
    )
})}

               <button 
                onClick={getdata}>getdata
            </button>
            <div>
                <button onClick={postData}>postdata</button>
                <button onClick={updateData}>updatedata</button>
<button onClick={deletedata}>delete</button>
                </div>
  {loading && <p>Loading...</p>}

        </>
    )
}

export default Promises;


 //     function simulateLogin(isvalid){
    //         return new Promise((resolve, reject)=>{
    //                 setTimeout(function() {
    //             if(isvalid){
    //                 resolve({
    //                     id: 23,
    //                     name: "john the don",
    //                     email: "johnthedon@gmail.com"
    //                 });
    //             }else{
    //                 reject("invalid credentials")
    //             }
    //         }, 1500);

    //     })
    // }
    //      simulateLogin(true)
    //        .then((user)=> {
    //             console.log("login details", user)
    //        })
    //        .catch((error)=>{
    //         console.log("error", error)
    //        })

    //    const wrongurl = 'https://typicode.com';
    //     function trainSearch() {
    //          fetch(wrongurl)
    //             .then(function (response) {
    //                 if(!response.ok){
    //                     throw new error("search failed:" + response.status);
    //                 }
    //                 return response.json();
    //             })
    //             .then(function (data) {
    //                 console.log(data.trains)
    //             })
    //             .catch(function (error) {
    //                 console.log(error.message);
    //             })
    //     }
    //     trainSearch() 

    // function trains(){
    //   axios.get('https://jsonplaceholder.typicode.com/todos/1', { 
    //       params: { 
    //           from: "HYD", 
    //           to: "BLR", 
    //           date: "2024-01-25" 
    //       } 
    //   }) 
    //   .then(function(response) { 
    //       const trains = response.data; 
    //       console.log("Trains found:", trains.length); 
    //   }) 
    //   .catch(function(error) { 
    //       console.log("Search failed:", error.message); 
    //   }); 
    // }
    // const [loading, setLoading] = useState('');
    // const BASE_URL = 'http://localhost:3000/v1/trains';
    // async function searchTrains(from, to) {
    //     try {
    //         setLoading(true);
    //         const response = await axios.get(BASE_URL, {
    //             params: {
    //                 from: from,
    //                 to: to
    //             }

    //         })
    //         return response.data;
    //         console.log(response.data)
    //     }
    //     catch (error) {
    //         console.log("error message", error)
    //     } finally {
    //         setLoading(false);
    //     }

    // }
    // searchTrains(10, 20);
