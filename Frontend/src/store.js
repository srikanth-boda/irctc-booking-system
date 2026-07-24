import { configureStore } from '@reduxjs/toolkit';
import  globalSlice  from './Redux/Reducers/trainSearchSlice'; // We will create this next
import  trainresultReducer  from './Redux/Reducers/trainResultSlice';


export const store = configureStore({
  reducer: {
    traindata: globalSlice,
    trainresult:trainresultReducer // Associates your reducer with a top-level state key
  },
});