import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    status: false,
    userData: null,
    // socket:null
};


const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action) => {
            console.log("setting payload " , action)
            state.status = true;
            state.userData = action.payload;
        
        },
        logout: (state) => {
            state.status = false;
            state.userData = null;
        },

        // setSocket:(state,action)=>
        // {
        //     state.socket = action.payload;
        // }
    },
});

export const { login, logout} = authSlice.actions;

export default authSlice.reducer;
