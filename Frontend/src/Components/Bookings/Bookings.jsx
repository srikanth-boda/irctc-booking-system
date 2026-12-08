
import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
// import VITE_RAZORPAY_KEY_ID from ".env";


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
    function handleDeletePassenger(index) {
        // Don't allow deleting the last passenger
        if (passengers.length === 1) {
            alert("At least one passenger is required");
            return;
        }

        const updatedPassengers = passengers.filter(
            (_, i) => i !== index
        );

        setPassengers(updatedPassengers);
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

    async function verifyPayment(paymentResponse) {
        try {

            const token = localStorage.getItem("token");

            const response = await axios.post(
                "http://localhost:3200/user/verify-payment",
                {
                    trainId,
                    passengers,

                    razorpay_order_id:
                        paymentResponse.razorpay_order_id,

                    razorpay_payment_id:
                        paymentResponse.razorpay_payment_id,

                    razorpay_signature:
                        paymentResponse.razorpay_signature
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log("Verification response:", response.data);

            if (response.data.success) {
                alert("Payment successful!");

                // Navigate to success page here
            }

        } catch (error) {

            console.log(
                "Payment verification error:",
                error.response?.data || error.message
            );

            alert("Payment verification failed");
        }
    }


    async function handlePayment(e) {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            // const response = await axios.post("http://localhost:3200/user/booking", {trainId, passengers}
            const response = await axios.post("http://localhost:3200/user/create-order", { trainId, passengers }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            const data = response.data;
            console.log("booking train response", response)

            const options = {

                key: import.meta.env.VITE_RAZORPAY_KEY_ID, //you dont give it in "" quotes you get error

                amount: data.amount,

                currency: "INR",

                order_id: data.id,

                handler: function (paymentResponse) {
                    console.log(paymentResponse);
                    verifyPayment(paymentResponse);

                }

            }
            const razor = new window.Razorpay(options);

            razor.open();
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


                        <br />
                        <br />

                        <button className="border boder-grey-200 hover:bg-blue-500 ml-[8px]" onClick={handleDeletePassenger}>delete passenger</button>

                    </div>
                ))}

                <button type="button" className="border boder-grey-200 hover:bg-blue-500 mr-[8px]" onClick={handleAddPassenger}>
                    + Add Passenger
                </button>
                <button className="border boder-grey-200 hover:bg-blue-500" onClick={handlePayment}>Pay Now</button>
            </div>
        </>
    )
}
export default Bookings;