import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice=createSlice({
    name:"wishlist",
    initialState:[],
    reducers:{
        addToWishlist:(state,actionFromView)=>{
state.push(actionFromView.payload)
        },
        removeWishlist:(state,removeId)=>{
         return state.filter(item=>item.id!==removeId.payload)
           
        }
    },
})
export const { addToWishlist,removeWishlist }=wishlistSlice.actions
export default wishlistSlice.reducer