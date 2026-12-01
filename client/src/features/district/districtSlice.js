import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    selectedDistrict: null,
    selectedOfficeId: null
};

const districtSlice = createSlice({
    name: "district",

    initialState,

    reducers: {

        setSelectedDistrict: (state, action) => {
            state.selectedDistrict = action.payload;
            state.selectedOfficeId = null;
        },

        clearSelectedDistrict: (state) => {
            state.selectedDistrict = null;
            state.selectedOfficeId = null;
        },

        setSelectedOffice: (state, action) => {
            state.selectedOfficeId = action.payload;
        },

        clearSelectedOffice: (state) => {
            state.selectedOfficeId = null;
        }

    }
});

export const {
    setSelectedDistrict,
    clearSelectedDistrict,
    setSelectedOffice,
    clearSelectedOffice
} = districtSlice.actions;

export default districtSlice.reducer;