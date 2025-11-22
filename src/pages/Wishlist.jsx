import React, { useEffect } from 'react'
import Header from '../components/Header'
import { FaHeartCircleXmark } from "react-icons/fa6";
import { FaCartPlus } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { removeWishlist } from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice';

const Wishlist = () => {
  const [wishedItem,setWishedItem]=useState({})
  const userWishlist = useSelector(state => state.wishlistReducer)
  const userCart = useSelector(state => state.cartReducer)
 const dispatch=useDispatch()

useEffect(()=>{
  setWishedItem(userWishlist)
})
const handleRemoveWish=(itemId)=>{
dispatch(removeWishlist(itemId))

}

const handleCart=(cart)=>{
dispatch(addToCart(cart))
const existingProduct=userCart?.find(item=>item.id==cart.id)
if(existingProduct){
alert("item quantity incremented")
}else{
alert("item added to cart")
}
}

  return (
    <div>
    <Header/>
      <div className='flex flex-row flex-wrap  justify-evenly' style={{ margin: '10px' }} >
{ wishedItem?.length>0? wishedItem?.map(product=>(

    <div key={product.id} className='w-[300px] h-[350px] border border-black-400 items-center text-center' style={{ margin: '10px', padding: '10px' }}>

      <img className='w-full h-[270px]' src={product.thumbnail} alt="no image"></img>
      <h1 className='font-bold' style={{marginBottom:'5px'}}>{product.title}</h1>
      <div className='flex justify-evenly'>

        <button onClick={()=>handleRemoveWish(product?.id)}><FaHeartCircleXmark className='text-red-600 text-2xl' style={{ margin: '10px' }} /></button>
      <button onClick={() => handleCart(product)}><FaCartPlus className='text-green-600 text-2xl' style={{ margin: '10px' }} /></button>
      </div>
    </div>

)) :<div className='text-red-600 font-bold text-3xl text-center'>Wishlist is empty</div>}
      </div>  </div>
  )
}

export default Wishlist
