import React from 'react'
import Main from '../components/Main'

const Homepage = () => {
  return (
    <div>
        <div className='bg-green-200 max-h-[200px] '>
            <div className=' flex justify-center mx-auto max-w-[700px] p-2.5'>
            <div className='border border-black p-3 max-w-[500px]'>
                <h1 className='text-lg font-bold'>Welcome to Hills Collections</h1>
                <p>Your one-stop shop for all goods, we sell high-quality products both edible and non-edible.</p>
                <button className='bg-black text-white py-1 px-3 rounded my-3'>Shop Now</button>
            </div>
           
        </div> 
        </div>
        
      <Main />
    </div>
  )
}

export default Homepage