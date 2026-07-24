import NavBar from "../Components/NavBar/NavBar";
import TrainCard from "../Components/TrainCard/TrainCard";
import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import LoaginPage from "./LoginPage";

function TrainSearch() {
    const location = useLocation();
    const navigate = useNavigate();

    const loggedInUser = location.state?.loggedInUser

    const trains = [
        { number: 12785, name: "Kacheguda Express", fare: 1250, seats: 25 },
        { number: 17221, name: "Kakinada Express", fare: 1100, seats: 12 },
        { number: 12296, name: "Sanghamitra Express", fare: 1350, seats: 0 }
    ];

    const { trainNumber } = useParams();

    function hadleBookNow(trainNumber) {
        navigate(`/bookingpage/:{trainNumber}`, {
            state: { loggedInUser },
        })
    };


    function handleLogOut() {
        navigate("/", { replace: true });
    }

    return (
        <>
        
            <div>
                <h2>Welcome,{loggedInUser} Search Trains</h2>
                {/* <button onClick={handleLogOut}>LogOut</button> */}
                <div>

                    {trains.map((train) => (
                        <div key={train.number} style={{ border: "1px solid #ddd", margin: "10px", padding: "15px" }}>
                            <h3>{train.name} ({train.number})</h3>
                            <p>Fare: ${train.fare}</p>
                            <p>Seats: {train.seats > 0 ? train.seats + "available" : "SOLD OUT"}</p>
                            <button onClick={hadleBookNow} disabled={train.seats === 0}>Book Now</button>
                        </div>
                    ))}
                </div>
            </div>


        </>
    );
}

export default TrainSearch;

