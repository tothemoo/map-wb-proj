import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    selectedDistrict: null
}

const districtSlice = createSlice({
    name:"district",

    initialState,

    reducers:{
        setSelectedDistrict: (state,action)=>{
            state.selectedDistrict = action.payload;
        },

        clearSelectedDistrict:(state)=>{
            state.selectedDistrict = null
        }
    }
})

export const {setSelectedDistrict, clearSelectedDistrict}=districtSlice.actions;

export default districtSlice.reducer;