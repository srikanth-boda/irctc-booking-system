import { createSlice } from '@reduxjs/toolkit';
import { data } from 'react-router-dom';

const globalstate = {
  filterdata:[],
  traindata: [],
  Loading: '',
  Error: [],

};
export const trainresultslice = createSlice({
  name: 'counter',
  initialState:globalstate,
  reducers: {
   
    triansearchResult: (state,action ) => {
      state.filterdata = action.payload;
      
 
    },
    feeddata: (state,action ) => {
      state.traindata = action.payload;
      // console.log("feeddata action",action)
 
    },
    setLoading: (state,action ) => {
      state.Loading = action.payload;
      
 
    },
    setError: (state,action ) => {
      state.Error = action.payload;
      
 
    }
  },
});

export const { triansearchResult,feeddata, setLoading, setError} = trainresultslice.actions;
export default trainresultslice.reducer;
