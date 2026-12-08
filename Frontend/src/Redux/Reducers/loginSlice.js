import { createSlice } from "@reduxjs/toolkit";

const globalstate = {
    logindata: []
}

const loginslice = createSlice({
    name: 'login',
    initialState: globalstate,
    reducers: {
        logindetails: (state,action ) => {
      state.logindata = action.payload;
      
 
    },
    }
})
export const { logindetails} = logindetails.actions;
export default loginslice.reducer;
