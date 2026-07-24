import axios from "axios"
import { useState } from "react"


function Calling() {



    const [traindetails, setTrainDetails] = useState({
        trainNumber: '',
        name: '',
        date: ''

    })
    console.log("traindetails", traindetails)
    function handleChanges(event) {
        const { name, value } = event.target
        setTrainDetails((previousvalue) => {
            return {

                ...previousvalue,
                [name]: value
            }
        }
        )
    }

    async function handlesubmit() {
        try {
            const response = await axios.post(`http://localhost:3200/api/bookings`, {
                params: {
                    trainNumber: traindetails.trainNumber,
                    name: traindetails.name,
                    date: traindetails.date
                },



            }

            );
            console.log("response", response.data)
        } catch (error) {
            console.log("error", error.message)


        }


    }

    return (
        <>
            trainNumber
            <input type="number" name="trainNumber" className="border border-grey-200" onChange={handleChanges} />
            passengername
            <input type="text" name="name" className="border border-grey-200" onChange={handleChanges} />
            date
            <input type="date" value={traindetails.date} name="date" className="border border-grey-200" onChange={handleChanges} />
            <button onClick={handlesubmit} className="border border-grey-200">booktrain</button>
        </>
    )
}

export default Calling;