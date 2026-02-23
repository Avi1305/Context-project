import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <>
            <div className='flex justify-center items-center gap-x-10 text-sm mb-10'>
                <NavLink className={(e) => e.isActive ? 'text-red-300' : ''} to='/'>
                    Home
                </NavLink>
                <NavLink className={(e) => e.isActive ? 'text-red-300' : ''} to='/recipes'>
                    Recipes
                </NavLink>
            
            
                <NavLink className={(e) => e.isActive ? 'text-red-300' : ''} to='/about'>
                    About Us
                </NavLink>

                <NavLink className={(e)=>`px-4 py-2 bg-gray-900 rounded ${e.isActive ? 'text-red-300' : ''}`} to='/create-recipe'>
                    Create Recipe
                </NavLink>
            </div>
            
                
            
        </>
  )
}

export default Navbar