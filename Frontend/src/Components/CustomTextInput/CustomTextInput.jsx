import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

export default function CustomTextInput(props) {
  return (
    <Box
      sx={{
        width: 310,
        maxWidth: "100%",
        position: "relative",
        top: "20px",
        left: "10px",
      }}
    >
      <TextField fullWidth {...props} />
    </Box>
  );
}
