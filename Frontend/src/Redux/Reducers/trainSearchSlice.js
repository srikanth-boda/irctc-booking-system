import { createSlice } from '@reduxjs/toolkit';
import { data } from 'react-router-dom';

const globalstate = {
  data: [],
};

export const globalSlice = createSlice({
  name: 'counter',
  initialState:globalstate,
  reducers: {
   
    adddata: (state,action ) => {
      state.data = action.payload;
 
    },
  },
});

export const { adddata } = globalSlice.actions;
export default globalSlice.reducer;
