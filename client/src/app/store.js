import { configureStore } from "@reduxjs/toolkit";
import districtReducer from "../features/district/districtSlice"

export const store = configureStore({
    reducer:{
        district:districtReducer
    }
})