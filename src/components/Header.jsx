import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchProduct } from '../redux/slices/productSlice'

const Header = ({insideHome}) => {
  const [text,setText]=useState("");
  const dispatch=useDispatch()
    const userWishlist  = useSelector(state => state.wishlistReducer)
      const userCart = useSelector(state => state.cartReducer)

const handleSearch=()=>{
  dispatch(searchProduct(text))
}

  return (
    <div className="w-full mx-5 h-[50px] bg-green-600 flex items-center justify-between" style={{ padding: '20px' }}>
   <Link to={"/"}><button><h1 className='text-4xl font-bold' style={{ color: 'cyan' }}>LOGO</h1></button></Link>
     <div className='flex row'>
  {insideHome && <div className="relative w-50 max-w-sm flex row " style={{marginRight:'10px'}}>
          <input
            type="search" onChange={(e)=>setText(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 pr-20 focus:outline-none focus:border-blue-500"
            placeholder="Search…"
          />
          <button onClick={handleSearch}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 focus:outline-none"
            type="button"
          >
            Search
          </button>
       
        </div>}
        <Link to={"/wishlist"}><button>Wishlist :<span style={{ marginLeft: '5px',marginRight:'15px',color:'white' }}>{userWishlist?.length}</span></button></Link>
       <Link to={"/cart"}> <button>Cart :<span style={{ marginLeft: '5px',color:'white' }}>{userCart?.length}</span></button></Link>
     </div>

    </div>
  )
}

export default Header
