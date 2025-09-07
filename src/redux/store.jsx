import { configureStore } from "@reduxjs/toolkit";
import KurtiReducer from "../redux/kurti/KurtiSlice";


export const store = configureStore({
    reducer: {
        kurti: KurtiReducer
    }
})