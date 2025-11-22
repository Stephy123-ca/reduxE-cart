import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts=createAsyncThunk("products/fetchProducts",async()=>{
    const result = await axios.get("https://dummyjson.com/products")
    sessionStorage.setItem("allProducts",JSON.stringify(result.data.products))
    return result.data.products
})

const productSlice=createSlice({
    name:"products",
    initialState:{
        dummyProduct:[],
        allProducts:[],
        loading:false,
        errorMsg:"",
    },
    reducers:{
searchProduct:(state,actionSearch)=>{
            state.allProducts = state.dummyProduct.filter(item=>item.title.toLowerCase().includes(actionSearch.payload))
}
    },
 extraReducers:(builder)=>{
    builder.addCase(fetchProducts.fulfilled,(state,apiResult)=>{
        state.dummyProduct = apiResult.payload
        state.allProducts=apiResult.payload
        state.loading=false
        state.errorMsg=""

    })
     builder.addCase(fetchProducts.pending, (state) => {
         state.dummyProduct = []
         state.allProducts = []
             state.loading = true
             state.errorMsg = ""

     })
     builder.addCase(fetchProducts.rejected, (state) => {
         state.dummyProduct = []
         state.allProducts = []
             state.loading = false
             state.errorMsg = "Api failed"

     })
 }
})
export const {searchProduct}=productSlice.actions
export default productSlice.reducer