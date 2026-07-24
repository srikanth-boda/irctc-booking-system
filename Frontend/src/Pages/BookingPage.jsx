import { useParams } from "react-router-dom";
import NavBar from "../Components/NavBar/NavBar";
import HomePage from "./HomePage";



function BookingPage() {

    const trains = [
        { id: 1, name: "Rajdhani", fare: 1200 },
        { id: 2, name: "Shatabdi", fare: 900 }
    ];

    const { trainNumber } = useParams();
    return (
        <>
            <div>

                <h2>Booking for train ${trainNumber}</h2>
                <p>Fill passenger details to continue</p>
                <HomePage trains={trains}/>
            </div>
        </>
    )
}

export default BookingPage;