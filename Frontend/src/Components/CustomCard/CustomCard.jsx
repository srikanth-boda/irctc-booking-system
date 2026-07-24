import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import './CustomCard.css'
import { private_createTypography } from '@mui/material';


const cards = [
    {
        id: 1,
        title: 'cc',
        description: 'Plants are essential for all life.',
        price: 1980,
        para: "Free Cancellation"
    },
    {
        id: 2,
        title: 'ce',
        description: 'Animals are a part of nature.',
        price: 1980
    },
    {
        id: 3,
        title: 'ce',
        description: 'Humans depend on plants and animals for survival.',
        price: 1980
    }, {
        id: 3,
        title: 'cc',
        description: 'Humans depend on plants and animals for survival.',
        price: 1980
    }
];

// const data = [{
//     id: 1,
//     trainName: "Vande Bharat Ex",
//     depature: "3:00 PM,29 Jun",
//     arrival: "8h 35m",
//     time: "11:35 PM,29 Jun"

// }]

function CustomCard({ trains }) {
    const [selectedCard, setSelectedCard] = React.useState(0);


    function renderData() {
        const { trainName, depature, arrival, time } = trains;
        return (

            <>
                
                    <div>{trainName}</div>
                    <div>{depature}</div>
                    <div>{arrival}</div>
                    <div>{time}</div>
               
            </>
        )
    }



function renderCards() {
    return cards.map((card, index) => (
        <Card key={card.id}>
            <CardActionArea
                onClick={() => setSelectedCard(index)}
                data-active={selectedCard === index ? '' : undefined}

                sx={{
                    height: '100%',
                    '&[data-active]': {
                        backgroundColor: 'action.selected',
                        '&:hover': {
                            backgroundColor: 'action.selectedHover',
                        },
                    },
                }}
            >

                <CardContent sx={{ height: '100%' }}>

                    <Typography variant="h5" component="div">
                        <div className='flex-card'>
                            <div>{card.title}</div>
                            <div>{card.price}</div>
                        </div>

                        <p className='card-Available'>Available 138</p>
                        <p className='card-free'>Free Cancellation</p>
                        <p>Updated few mins ago</p>

                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {/* {card.description} */}
                    </Typography>

                </CardContent>
            </CardActionArea>
        </Card>
    ))
}


return (
    <>
        <div className='flex-container'>
            {renderData()}
        </div>

        <Box
            sx={{
                width: '100%',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(200px, 100%), 1fr))',
                gap: 2,
                marginTop: '30px'
            }}
        >

            {renderCards()}
        </Box>
    </>
);
}

export default CustomCard;
