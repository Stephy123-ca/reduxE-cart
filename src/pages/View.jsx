import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { FaHeart } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToWishlist } from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice';

const View = () => {
  const dispatch=useDispatch()
  const [product,setProducts]=useState({});
  const {id} =useParams()
  const userWishlist = useSelector(state => state.wishlistReducer)
  const userCart = useSelector(state => state.cartReducer)
  useEffect(()=>{
    if(sessionStorage.getItem("allProducts")){
      const result=JSON.parse(sessionStorage.getItem("allProducts"))
      const prod = result.find(item => item.id == id)
      setProducts(prod)
    }
  },[])



const handleWishlist=(product)=>{
  const existingProduct = userWishlist?.find(item=>item.id==product.id)
 if(existingProduct){
alert("item already added")
}else{
  dispatch(addToWishlist(product))
  alert("item added to Wishlist")
}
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
<div className='flex flex-row justify-center'>
        <div className='flex flex-row flex-wrap justify-around ' style={{ margin: '10px' }}>
          <div className='w-[300px] h-[350px] border border-black-400 items-center' style={{margin:'10px',padding:'10px'}}>
         
            <img className='w-full h-[300px]' src={product?.thumbnail}></img>
            <div className='flex justify-evenly'>
              <button onClick={()=>handleWishlist(product)}><FaHeart className='text-red-600 text-xl' style={{margin:'10px'}}/></button>  
              <button onClick={() => handleCart(product)}><FaCartPlus className='text-green-600 text-2xl' style={{ margin: '10px' }} /></button> 
                      </div>
          </div>   
  </div>
  <div style={{margin:'10px',padding:'10px'}}>
          <p style={{margin:'5px'}}><span className='font-bold'>pid:</span><span style={{ marginLeft: '5px' }}>{product?.id}</span></p>
          <p style={{margin:'5px'}}><span className='font-bold'>Title:</span><span style={{ marginLeft: '5px' }}>{product?.title}</span></p>
          <p style={{margin:'5px'}}><span className='font-bold'>Description:</span><span style={{ marginLeft: '5px' }}>{product?.description}</span></p>
          <div>
          {product.reviews?.length>0 ? product.reviews.map(item=>(
            <div key={item.reviewerName} className='border p-5 shadow' style={{marginBottom:'10px'}}>
              <p style={{marginLeft:'5px'}}><span className='font-bold' style={{marginLeft:'5px'}}>{item.reviewerName}</span>:<span style={{marginLeft:'5px'}}>{item.comment}</span></p>
              <p style={{ marginLeft: '10px' }}>rating:<span className='font-bold' style={{ marginLeft: '5px' }}>{item.rating} </span><FaStar className='text-yellow-400' style={{display:'inline',marginBottom:'5px',marginLeft:'3px'}}/></p>
            </div>
          )):<p>no review</p> }
          </div>
  </div>
</div>
    </div>
  )
}

export default View
