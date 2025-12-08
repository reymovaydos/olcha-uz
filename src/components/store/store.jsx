import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartsSlice"
export const store = configureStore({
    reducer: {
        reducer: cartReducer
    }
})