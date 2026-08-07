
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";



function Bookings() {
    const { trainId } = useParams();
    console.log("trainId", trainId)


    const [data, setData] = useState('')


    async function hadle() {
        try {
            const response = await axios.get(`http://localhost:3200/user/trains/${trainId}`);
            console.log("response from the bookings", response.data.data)
            setData(response.data.data)

        } catch (error) {
            console.log("error", error.message)

        }
    }
    console.log("data in booking", data)
    useEffect(() => {
        hadle()

    }, [trainId])



    const [passengers, setPassengers] = useState([
        {
            name: "",
            age: "",
            gender: "",
        },
    ]);

    function handleAddPassenger() {
        setPassengers([
            ...passengers,
            {
                name: "",
                age: "",
                gender: "",
            },
        ]);
    }

    function handleChange(index, e) {
        const { name, value } = e.target;

        const updatedPassengers = [...passengers];

        updatedPassengers[index][name] = value;

        setPassengers(updatedPassengers);
        console.log(passengers);

    }



    // function handleChange(index, e) {
    //     const { name, value } = e.target;

    //     const updatedPassengers = [...passengers];

    //     updatedPassengers[index][name] = value;

    //     setPassengers(updatedPassengers);
    // }


    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const response = await axios.post("http://localhost:3200/user/booking", {trainId, passengers},{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            })
            console.log("booking train response", response.data)
        } catch (error) {
            console.log("this is error", error.message)
        }
    }



    return (
        <>
            <div>thi is bookings id: {trainId}</div>
            <p>{data.trainName}</p>
            <p>{data.trainNumber}</p>
            <p>{data.price}</p>

            <div>
                <h3>Passenger details</h3>
                {passengers.map((passenger, index) => (
                    <div className="flex"
                        key={index}
                        style={{
                            border: "1px solid gray",
                            padding: "20px",
                            marginBottom: "15px",
                        }}
                    >


                        <input
                            type="text"
                            name="name"
                            placeholder="Enter Name"
                            value={passenger.name}
                            onChange={(e) => handleChange(index, e)}
                        />

                        <br />
                        <br />

                        <input
                            type="number"
                            name="age"
                            placeholder="Enter Age"
                            value={passenger.age}
                            onChange={(e) => handleChange(index, e)}
                        />

                        <br />
                        <br />

                        <select
                            name="gender"
                            value={passenger.gender}
                            onChange={(e) => handleChange(index, e)}
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </div>
                ))}

                <button type="button" onClick={handleAddPassenger}>
                    + Add Passenger
                </button>

                <br />
                <br />

                <button className="border boder-grey-200 hover:bg-blue-500" onClick={handleSubmit}>Book Ticket</button>
            </div>
        </>
    )
}
export default Bookings;