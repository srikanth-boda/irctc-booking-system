import { lazy, Suspense, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Trains from './Trains'
import SeachPage from './Pages/SearchPage'
import LoaginPage from './Pages/LoginPage'
import HomePage from './Pages/HomePage'
import NavBar from './Components/NavBar/NavBar'
import BookingPage from './Pages/BookingPage'
import TrainSearch from './Pages/TrainSearch'
import React from 'react'
import GlobalCard from './Components/TrainListCard/TrainListCard'
import RenderTrainTicketData from './Components/RenderTrainTicketData/RenderTrainTicketData'
import { createContext } from 'react'
import Promises from './Components/Promises/Promises'
import BookTicket from './Components/BookTicket/BookTicket'
import AutheticationRoute from './Components/AuthenticationRoute/AuthenticationRoute'
import PopUp from './Components/PopUp/PopUp'
import SignUp from './Pages/SignUp/SignUp'
import TrainListCard from './Components/TrainListCard/TrainListCard'
import Spinner from './Components/Spinner/Spinner'
import StationSearch from './Components/StationSearch'
import Bookings from './Components/Bookings/Bookings'


const login = lazy(() => import('./Pages/LoginPage'));
const TrainlistCard = lazy(() => import('./Components/TrainListCard/TrainListCard'));
const bookticket = lazy(() => import('./Components/BookTicket/BookTicket'));









const userData = {
  id: 1,
  name: "Shiva",
  email: "shiva@example.com",
};


export const TrainSystem = createContext();
export const userDetails = createContext();

function App() {
  // const [count, setCount] = useState(0)

  const trainData = ["hiiiii", "testtttt", "summerrrrrrrrrr"
  ];


  const [loggedinUser, setloggedinUser] = useState([{
    id: 1,
    name: "srikanth"
  }]);






  return (
    <>




      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route path='/login' element={<LoaginPage />} />
          {/* <Route path='/pages' element={<SeachPage />} />
        <Route path='/popup' element={<PopUp />} /> */}
          <Route path='/' element={<SignUp />} />
          <Route path="/bookings/:trainId" element={<Bookings />} />

          {/* <Route element={<AutheticationRoute />}>        protected  or provate routes  */}   
            <Route path="/trainsearch" element={<TrainSearch />} />
            <Route path='/bookingpage' element={<BookingPage />} />
            <Route path="/train-search" element={<BookTicket />} />
            <Route path='/reder-train-result' element={<TrainListCard />} />
            <Route path='/navbar' element={<NavBar />} />

           {/* </Route>  */}
        </Routes>
      </Suspense>

    </>
  )
}

export default App;
