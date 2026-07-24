import React from "react";
import CoustomTextInput from "../Components/CoustomTextInput/CustomTextInput";


function HomePage({trains}) {
    debugger
    console.log("trains", trains)

    return (
        <>
            <h1>Hi this is HomePage</h1>
            <CoustomTextInput type="text" label="username" />
        </>
    )
}

export default HomePage;