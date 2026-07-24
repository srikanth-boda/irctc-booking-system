import './TrainCard.css';
import React from "react";
import { useNavigate } from "react-router-dom";

function TrainCard({ number, name, fare, seats }) {

    const navigate = useNavigate();

    const handleBook = () => {
        navigate(`bookingpage/${number}`);
    }

    const cardClass = seats > 0 ? "train-card" : "train-card sold-out";
    return (

        <>
            <div className="train-card">
                <div>
                    <h5>{name}</h5>
                    <p>{fare}</p>
                    <p>{seats > 0 ? seats + "seats left" : "seats sold"}</p>
                    <button onClick={handleBook} disabled={seats === 0}>BookNow</button>
                </div>
            </div>

        </>
    )
}

export default TrainCard;