import axios from 'axios';
import { useState, useEffect, useRef } from 'react'; 
 
  function StationSearch() { 
      const [searchText, setSearchText] = useState(""); 
      const [results, setResults] = useState([]); 
    //   const debounceTimer = useRef(null); 
 
      function handleSearch(event) { 
          const text = event.target.value; 
          setSearchText(text); 
 
          // Clear previous timer 
          clearTimeout(debounceTimer.current); 
 
          // Set new timer — only fires if user stops for 300ms 
          debounceTimer.current = setTimeout(() => { 
              if (text.length >= 3) { 
                  fetchStations(text); 
              } 
          }, 5000); 
      } 
      console.log("result is api data", results)
 
      
      async function fetchStations(query) { 
           const response = await axios.get(
          `https://api.railradar.in/v1/trains/between/UJN/INDB?date=2026-06-22&search=${query}`,
          { headers: { "Authorization": "Bearer rg_b572ba3e11564a46b01c6e131c122831" } }
        ); 
          setResults(response.data); 
          console.log("query",query)
      } 
 
      return ( 
          <div> 
              <input 
                  type="text" 
                  value={searchText} 
                  onChange={handleSearch} 
                  placeholder="Type station name..." 
              /> 
              {/* <button onClick={handleSearch}> fetchdata </button> */}
              {results?.data?.trains?.length >0 && results?.data?.trains?.map(station => ( 
                  <div key={station.code}>{station?.train?.name}</div> 
              ))} 
          </div> 
      ); 
  } 
  export default StationSearch;