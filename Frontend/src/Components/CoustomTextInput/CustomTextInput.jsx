import { Box } from "@mui/material";
import TextField from "@mui/material/TextField";


function CustomTextInput(props){

    return(
        <Box sx={{
            width: 400,
            maxwidth: "100%",
            position: "relative",
            top: "20px",
            left: "10px",
            height: "50px"
          
        }}>

        <TextField fullwidth {...props} />
        </Box>
    )
}

export default CustomTextInput;