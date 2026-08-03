
import './BookTicket.css'
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import CustomTextInput from "../CustomTextInput/CustomTextInput";
import { useEffect, useState } from "react";
import { validate } from '../ReusableComponents/validatesearchtrains';
import { Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { feeddata, setError, setLoading, triansearchResult } from '../../Redux/Reducers/trainResultSlice';
import { buttonBaseClasses } from '@mui/material';
import axios from 'axios';
import { useDebounce } from '../Utilities/useDebounce';




const bookArray = [
  { value: "ALL", key: "All Classes" },
  { value: "EA", key: "Anubhuti Class (EA)" },
  { value: "1A", key: "AC First Class (1A)" },
  { value: "EV", key: "Vistadome AC (EV)" },
  { value: "EC", key: "Exec. Chair Car (EC)" },
  { value: "2A", key: "AC 2 Tier (2A)" },
  { value: "FC", key: "First Class (FC)" },
  { value: "3A", key: "AC 3 Tier (3A)" },
  { value: "3E", key: "AC 3 Economy (3E)" },
  { value: "VC", key: "Vistadome Chair Car (VC)" },
  { value: "CC", key: "AC Chair Car (CC)" },
  { value: "SL", key: "Sleeper (SL)" },
  { value: "VS", key: "Vistadome Non AC (VS)" },
  { value: "2S", key: "Second Sitting (2S)" },
];

const quotaOptions = [
  {
    value: "GENERAL",
    key: "GENERAL",
  },
  {
    value: "LADIES",
    key: "LADIES",
  },
  {
    value: "LOWER",
    key: "LOWER BERTH/SR.CITIZEN",
  },
  {
    value: "PWD",
    key: "PERSON WITH DISABILITY",
  },
  {
    value: "TATKAL",
    key: "TATKAL",
  },
  {
    value: "PREMIUM",
    key: "PREMIUM TATKAL",
  },
];
// dry


const pnrStatus = [{
  img: "https://www.irctc.co.in/nget/assets/images/icons/pnr.png",
  heading: "PNR STATUS"
},
{
  img: "https://www.irctc.co.in/nget/assets/images/icons/chart.png",
  heading: "CHARTS/VACANCY"
}]


function renderPnrStatusData() {
  return pnrStatus.map((ele, index) => {
    return (


      <div key={index} className="pnr-status-container">
        <img
          src={ele.img}
          alt="pnr status"
          className="pnr-image"
        />
        <h1 className="pnr-heading">{ele.heading}</h1>
      </div>

    )
  })
}


function BookTicket() {

  const dispatch = useDispatch()
  const [errors, setErrors] = useState('');

  const navigate = useNavigate();

  const [ticketSearch, updateTicketSearch] = useState({
    From: "",
    To: "",
    ddmmyy: "",
    classes: "",
    category: "",
    personwithDisibility: false
  })

  const debouncedSearch = useDebounce(ticketSearch, 5000);
  console.log("debouncedSearchTerm",debouncedSearch)

  useEffect(() => {
    if (debouncedSearch) {
      console.log("Fetching API results for:", debouncedSearch);
      fetchdata()
      // Run your fetch/axios function here
    }
  }, [debouncedSearch]);


  function captureSearchData(event) {

    // single value update cheyali ? 
    // updateTicketSearch(event.target.value)

    const value = event.target.value;
    const name = event.target.name;

    const checked = event.target.checked;
    console.log("checked", checked)

    updateTicketSearch((prevTicketSearch) => {
      return {
        ...prevTicketSearch, [name]: checked ? checked : value

      }
    })
  }


  const TrainResultData = useSelector((state) => state.trainresult.traindata)
  console.log("TrainResultData", TrainResultData)

  
  const isLoading = useSelector((state) => state.trainresult.Loading)


  function SearchTrains() {
    console.log("ticketSearch", ticketSearch)
    const isValid = validate(ticketSearch, setErrors);

    if (isValid) {
    fetchdata()
    console.log("errors", "errors", errors, isValid)
    console.log('Form data submitted successfully:', ticketSearch);
    // debugger
    // const FilteredData = TrainResultData?.data?.trains?.filter((trains) => {
    //   console.log("trains from filter", trains)
    //   return (
    //     trains.from.name === ticketSearch.From && trains.to.name === ticketSearch.To
    //   )
    // })
    // console.log("resultTrainData with filter", FilteredData)
    // dispatch(triansearchResult(FilteredData))

    navigate('/reder-train-result')
    }

    //  else {
    //   setErrors(errors.message)

    //   console.log('Validation failed. Please correct errors.', errors);
    //   // alert("fields are required");

    // }

  }


   async function fetchdata() {

      try {
        dispatch(setLoading(true))

        const response = await axios.get(
          `https://api.railradar.in/v1/trains/between/UJN/INDB?date=2026-06-22` ,
          { headers: { "Authorization": "Bearer rg_b572ba3e11564a46b01c6e131c122831" } }
        );
        // const data = await response;
        console.log("data", response.data);
        dispatch(feeddata(response.data))
        
        console.log("finding lenth of data", response.data.data.count)
      } catch (error) {
        dispatch(setError(error.message))
        console.log("error message", error.message)
      } finally {
        dispatch(setLoading(false))
      }
    }





  // useEffect(() => {

  //   fetchdata("2026-06-22");
  
  // }, []);

  
  // const [journeyDate, setJourneyDate] = useState("")

  // useEffect(() => {
  //   console.log("useEffect triggered. Date changed:", journeyDate);
  //   if (journeyDate) {
  //     fetchdata(journeyDate);
  //     console.log("journeyDate",journeyDate)
  //   }
  // }, [journeyDate]);




  return (

    <>
    <button onClick={fetchdata}>fetchdata</button>
      {isLoading && <p>Loading Trains please wait....</p>}
      {/* <button className='border border-gray-300 relative top-3 bg-green-300 text-black hover:bg-green-700' onClick={fetchdata}>fetchdata</button> */}
      <div className="book-container">
        <div className="pnr-container">
          {renderPnrStatusData()}

        </div>
        <div className="ticket-container">
          <h1 className="book-heading">BOOK TICKET</h1>

          <div className="input-container">
            <CustomTextInput label="From" onChange={captureSearchData} name="From" />

            <div className="swap-icon">
              <SwapHorizIcon />
            </div>
            <CustomTextInput label="To" onChange={captureSearchData} name="To" />
          </div>

          <div className="input-container">
            <CustomTextInput type="date" onChange={captureSearchData} name="ddmmyy" />

            <select defaultValue="ALL" className=" border border-gray-300 relative top-5 left-3 max-w-[315px] w-full"
              onChange={captureSearchData}
              name="classes"
            >
              {bookArray.map((item) => (
                <option key={item.value} value={item.value} name="classes">
                  {item.key}
                </option>
              ))}
            </select>
          </div>
          <div>

            <select defaultValue="GENERAL" className="  border border-gray-300 relative top-12 left-3 max-w-[315px] w-full h-13"

              onChange={captureSearchData} name="category"

            >
              {quotaOptions.map((item) => (
                <option key={item.key} value={item.value} >
                  {item.value}
                </option>
              ))}
            </select>
          </div>

          <div className="checkbox-container">
            <label className="checkbox-item">

              <input type="checkbox" name='personwithDisibility' value={ticketSearch.personwithDisibility.checked} onChange={captureSearchData} />
              <span>Person With Disability Concession</span>
            </label>

            <label className="checkbox-item">
              <input type="checkbox" onChange={captureSearchData} />
              <span>Flexible With Date</span>
            </label>

            <label className="checkbox-item">
              <input type="checkbox" onChange={captureSearchData} />
              <span>Railway Pass Concession</span>
            </label>
          </div>
          <div className="button-container">
            <button className="search-btn" onClick={SearchTrains} disabled={isLoading}>{isLoading ? "Loading..." : "Search Trains"}</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default BookTicket;
