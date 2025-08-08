import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: 0,
    first_name: "No Name",
    last_name: "No Lastname",
    phone: "999999999",
};

export const counerSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1;
        },

        decrement: (state) => {
            state.value -= 1;
        },

        changeFirstname: (state, action) => {
            state.first_name = action.payload;
        },

        changeLastname: (state, action) => {
            state.last_name = action.payload;
        },

        changePhone: (state, action) => {
            state.phone = action.payload;
        },
    },
});

export const { increment, decrement, changeFirstname, changeLastname, changePhone } = counerSlice.actions;

export default counerSlice.reducer;
