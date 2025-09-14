import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <header className='bg-green-950 text-white shadow-2xl'>
        <nav className='flex justify-between items-center mx-auto p-4 max-w-[1200px] h-[70px]'>
            <Link to="/">
            <h1>Hills Collections</h1>
            </Link>
         <div className='flex gap-4'>
             <Link to='/category'>Category</Link> 
             <Link>Promo</Link>
             <Link>Shop</Link>
         </div>
        </nav>

    </header>
  )
}

export default Navbar