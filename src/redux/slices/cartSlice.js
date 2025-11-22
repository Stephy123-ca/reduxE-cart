import { createSlice } from "@reduxjs/toolkit";

const cartSlice=createSlice({
    name:"cart",
    initialState:[],
    reducers:{
        addToCart:(state,actionFromCart)=>{
const existingProduct=state.find(item=>item.id==actionFromCart.payload.id)
if(existingProduct){
existingProduct.quantity++
existingProduct.totalPrice=existingProduct.price*existingProduct.quantity
const remainingProduct=state.filter(item=>item.id!=existingProduct.id)
 state=[...remainingProduct,existingProduct]
}else{
     state.push({...actionFromCart.payload,quantity:1,totalPrice:actionFromCart.payload.price})
}
        },
        incrementQuantity:(state,actionIncrement)=>{
const existingProduct=state.find(item=>item.id==actionIncrement.payload)
            if (existingProduct) {
                existingProduct.quantity++
                existingProduct.totalPrice = existingProduct.price * existingProduct.quantity
                const remainingProduct = state.filter(item => item.id != existingProduct.id)
                state = [...remainingProduct, existingProduct]
            }
        },
        decrementQuantity: (state, actionIncrement) => {
            const existingProduct = state.find(item => item.id == actionIncrement.payload)
            if (existingProduct.quantity>1) {
                existingProduct.quantity--
                existingProduct.totalPrice = existingProduct.price * existingProduct.quantity
                const remainingProduct = state.filter(item => item.id != existingProduct.id)
                state = [...remainingProduct, existingProduct]
            }
        },
        removeFromCart:(state,removeId)=>{
         return state.filter(item=>item.id!==removeId.payload)
           
        },
        emptyCart:(state)=>{
         return state=[]
        },
    },
})
export const { addToCart, incrementQuantity, decrementQuantity,removeFromCart,emptyCart } = cartSlice.actions
export default cartSlice.reducer