import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CustomCard from '../CustomCard/CustomCard';
import RenderTrainTicketData from '../RenderTrainTicketData/RenderTrainTicketData';
import { triansearchResult } from '../../Redux/Reducers/trainResultSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';


// const trainsData = [{
//     id: 1,
//     trainName: "Vande Bharat Ex",
//     depature: "3:00 PM,29 Jun",
//     arrival: "8h 35m",
//     time: "11:35 PM,29 Jun"

// }, {
//     id: 2,
//     trainName: "Gharibrat EX",
//     depature: "3:00 PM,29 Jun",
//     arrival: "8h 35m",
//     time: "11:35 PM,29 Jun"

// }, {
//     id: 3,
//     trainName: "ghatkesari Ex",
//     depature: "3:00 PM,29 Jun",
//     arrival: "8h 35m",
//     time: "11:35 PM,29 Jun"

// }]



function TrainListCard() {

    debugger
    const TrainResultData = useSelector((state) => state.trainresult.traindata)
    console.log("TrainResultData", TrainResultData)

  const trains = TrainResultData?.data ?? [];
  const { from, to } = trains[0] || {};

const navigate = useNavigate();
function handlebookings(trainId){
    console.log("trainid is navigating",trainId)
    navigate(`/bookings/${trainId}`)
}



    return (
        <>
         <h3>{trains?.length} Result for {from} → {to}</h3>
         
            <Box sx={{ minWidth: 275 }}>
                {/* {TrainResultData?.length > 0 && TrainResultData?.map((ele,index) => { */}
  
                {TrainResultData?.data?.length > 0 && TrainResultData?.data?.map((ele, index) => {
                    
                    return (

                        <>
                            <Card key={ele._id} variant="outlined" style={{ backgroundColor: 'Chartreuse', margin: 20, gap: 50 }}>
                                <CardContent>
                                    <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                                        TrainNumber:{ele?.trainNumber}
                                    </Typography>
                                    <Typography variant="h5" >
                                    </Typography>
                                    <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>
                                       TrainName:{ele?.trainName}
                                    </Typography>
                                    <Typography variant="body2">
                                        from:{ele?.from}

                                    </Typography>
                                    <Typography variant="body2">
                                        to:{ele?.to}
                                           
                                    </Typography>
                                    <Typography variant="body2">
                                        price:{ele?.price}
                                           
                                    </Typography>
                                    <button className='border border-white-200' onClick={()=>handlebookings(ele.trainId)}>Booknow</button>
                                </CardContent>
                            </Card>
                        </>

                    )
                })}

            </Box>
        </>
    );
}


export default TrainListCard;