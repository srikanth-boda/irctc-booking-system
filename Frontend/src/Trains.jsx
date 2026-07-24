import { useState } from "react";

function Trains() {
    const [searchResult, setsearchResult] = useState([
        { Id: 1, name: "PRAKASHAM EXP", status: "CONFIRMED" },
        { Id: 2, name: "KAKINADA EXP", status: "CANCELLED" },
        { Id: 3, name: "SANGAMITRA EXP", status: "CONFIRMED" },
        { Id: 4, name: "VADEBHARAT EXP", status: "CONFIRMED" },
        { Id: 5, name: "EXPRESS", status: "CONFIRMED" }
    ]);
    // return <div className="gb-container"></div>;

    const [searchText, setsearchText] = useState("");

    const seatsearch = (event) => {
        setsearchText(event.target.value)
    };

    const filtersearchResult = searchResult.filter((train) => (
        train.name.toLowerCase().includes(searchText.toLowerCase())
    ))

    function serchTrains() {

    }

    return (

        <div>
            <input type="text"
                value={searchText}
                placeholder="search for trains"
                onChange={seatsearch}
            />
            {filtersearchResult.map((train) =>(
                <div key={train.Id} className="train-card">
                    <h2>{train.name}</h2>
                    <p>{train.status}</p>
                </div>
             
            ))}
        </div>

    );
}

export default Trains;