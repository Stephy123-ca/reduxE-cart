import React from 'react'
import Header from '../components/Header'
import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react';
import { useEffect } from 'react';
import { decrementQuantity, emptyCart, incrementQuantity, removeFromCart } from '../redux/slices/cartSlice';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const dispatch=useDispatch()
  const [cartTotal,setCartTotal]=useState(0);
  const userCart=useSelector(state=>state.cartReducer)
 const navigate=useNavigate()
  useEffect(()=>{
if(userCart.length>0){
setCartTotal(userCart?.map(item=>item.totalPrice).reduce((a,b)=>a+b))
}
  },[userCart])

  const handleCheck=()=>{
    dispatch(emptyCart())
alert("Your Order is Recieved")
navigate('/')
  }


  return (
    <div>
    <Header/>
      <div className="overflow-x-auto">
  <div className='grid grid-cols-3 gap-4' style={{ marginTop:'15px',padding:'10px'}}>
          {userCart?.length > 0 ?
          <div className='col-span-2  border shadow'>
            
            <table className="table-auto w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-4 py-2 ">#</th>
                  <th className="px-4 py-2 ">Name</th>
                  <th className="px-4 py-2 ">Product</th>
                  <th className="px-4 py-2 ">Quantity</th>
                  <th className="px-4 py-2 ">Price</th>
                  <th className="px-4 py-2">...</th>
                </tr>
              </thead>
               <tbody style={{ marginLeft: '20px' }} className='text-center' >
               {userCart?.map((item,index) => ( 
                <tr key={item.id}>
                  <td className="px-5 py-2" style={{ marginLeft: '20px' }} >{index+1}</td>
                  <td className="px-4 py-2" style={{ marginLeft: '20px' }} >{item.title}</td>
                  <td className="px-4 py-2" style={{ marginLeft: '20px' }} ><img width={'80px'} height={'80px'} src={item.thumbnail} /></td>
                  <td className="px-4 py-2 text-center" style={{ marginLeft: '20px' }} >
                    <div className='flex justify-center items-center' style={{ marginTop: '10px' }}>
                       <button onClick={() => dispatch(decrementQuantity(item?.id))} className='mx-2' style={{ marginRight: '5px' }}>-</button>
                      <input type='text' value={item.quantity} className='border shadow' style={{ marginRight: '5px' }} />
                       <button onClick={() =>dispatch(incrementQuantity(item?.id))}>+</button>
                    </div>
                  </td>
                  <td className="px-4 py-2" style={{ marginLeft: '20px' }} >{item?.totalPrice}</td>
                    <td className="px-4 py-2" style={{ marginLeft: '15px' }} ><button onClick={()=>dispatch(removeFromCart(item?.id))}><MdDelete className='text-red-600 text-2xl' /></button></td>



                </tr>))}
              </tbody>

              </table>
             <div className='float-right mt-5' style={{ marginTop: '10px', padding: '10px' }}>
              <button onClick={()=>dispatch(emptyCart())} className='bg-red-500 text-white rounded' style={{ marginRight: '5px', padding: '5px' }}>Empty Cart</button>
            <Link to={"/"}><button className='bg-blue-600 text-white rounded' style={{ marginRight: '5px', padding: '5px' }}>Shop More</button></Link>
            </div>
            </div> : <div className='col-span-3 text-red-600 font-bold text-3xl text-center'>Your Cart is Empty</div>}
         
      <div className='col-span-1' style={{padding:'5px'}}>
    {userCart.length>0 ? <div className='border p-5 shadow text-center'>
              <h1 className='font-bold bg-gray-200' style={{ marginBottom: '5px' }}>Checkout</h1>
              <p className='font-bold'>Total Amount:<span className='text-red-600' style={{ marginLeft: '5px' }}>${cartTotal}</span></p>
              <button onClick={handleCheck} className='bg-green-600 text-white rounded' style={{ padding: '5px', margin: '10px' }} type="submit">Checkout</button>
            </div>:""}
      </div>
  </div>
      </div>

    </div>
  )
}

export default Cart
