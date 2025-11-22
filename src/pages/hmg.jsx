<div className='flex justify-center items-center text-center'>
    <button onClick={handleBackward}><FaBackward className='text-2xl' /></button>
    <span className='text-2xl'>{currentPage} of {totalPage}</span>
    <button onClick={handleForward}><FaForward className='text-2xl' /></button>
</div> 

import { FaForward } from "react-icons/fa";
import { FaBackward } from "react-icons/fa";