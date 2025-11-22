import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/slices/productSlice'
import { Link } from 'react-router-dom'
import { FaForward } from "react-icons/fa";
import { FaBackward } from "react-icons/fa";

const Home = () => {
  const { allProducts, loading, errorMsg } = useSelector(state => state.productReducer)
  const dispatch = useDispatch()
 const [currentPage,setCurrentPage]=useState(1)
 const productsPerPage=8
 const totalPages = Math.ceil(allProducts?.length/productsPerPage)
const currentPageLastIndex=currentPage*productsPerPage
const currentPageFirstIndex=currentPageLastIndex-productsPerPage
const visibleProducts=allProducts?.slice(currentPageFirstIndex,currentPageLastIndex)

const handleForward=(e)=>{
  e.preventDefault()
if(currentPage!=totalPages){
  setCurrentPage(currentPage+1)
}
}
  const handleBackward = (e) => {
    e.preventDefault()
    if (currentPage != 1) {
      setCurrentPage(currentPage - 1)
    }
  }


  useEffect(() => {
    dispatch(fetchProducts())
  }, [])

  return (

    <>
      <Header insideHome={true} />
      {loading ?
        <div className='flex justify-center items-center' style={{ marginTop: '100px', marginBottom: '100px' }}><img width={'100px'} height={'100px'} src='https://www.lucylooandroo.com/cdn/shop/t/6/assets/loading.gif?v=135655685998696985211639013649' style={{ margin: '10px' }} /></div> :


        <div className="grid grid-cols-4 gap-4" style={{ padding: '10px', margin: '20px' }}>
          {allProducts?.length > 0 ? visibleProducts?.map(product => (


            <div className='border text-center' key={product.id}>
        <div style={{marginBottom:'3px'}}>
                <img src={product.thumbnail} />
                <p className='font-bold text-xl' style={{padding:'5px'}}>{product.title}</p>
        </div>
              <Link to={`/${product.id}/view`}><button className='bg-green-600 text-white' style={{ padding: '10px', margin: '10px' }}>View More</button></Link>
            </div>

          )) : 
           <div className='col-span-4 flex justify-center items-center'>
               <div className='p-5 text-center '>
                  <img width={'300px'} height={'300px'}  src="https://cdni.iconscout.com/illustration/premium/thumb/product-is-empty-illustration-svg-download-png-6430781.png"/>
              <p className='font-bold text-4xl'>Products not found</p>
    
               </div>
           </div>
          }
     
        </div>

      }
      <div className='flex justify-center items-center text-center'>
        <button onClick={handleBackward} style={{ marginRight: '7px' }}><FaBackward className='text-xl cursor-pointer' /></button>
        <span className='text-xl ' style={{ marginRight: '7px' }}>{currentPage} of {totalPages}</span>
        <button onClick={handleForward}><FaForward className='text-xl cursor-pointer' /></button>
      </div> 
    </>

  )
}

export default Home
