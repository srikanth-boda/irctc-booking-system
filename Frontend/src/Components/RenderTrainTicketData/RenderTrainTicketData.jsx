import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CustomCard from '../CustomCard/CustomCard';
import GlobalCard from '../TrainListCard/TrainListCard';
import { useContext } from 'react';
import TrainSearch from '../../Pages/TrainSearch';
import { TrainSystem, userDetails } from '../../App';






function RenderTrainTicketData() {
debugger
    const trainData = useContext(TrainSystem);
    // const { loggedinUser, setloggedinUser } = useContext(userDetails)
    return (

        <>
        {/* <div key={loggedinUser.id}>welcome! {loggedinUser[0].name}</div>
        <button onClick={()=> setloggedinUser(userData)}>change user</button> */}
        {/* <div>{trainData[2]}</div> */}
        
            <GlobalCard Data={trainsData} />


        </>
    )
}

export default RenderTrainTicketData;