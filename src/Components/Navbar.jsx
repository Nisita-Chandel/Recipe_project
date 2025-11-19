import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-center items-center gap-20 mr-[8rem] '>
        <NavLink to = "/" className={(e)=>(e.isActive ? "text-red-400" : "")} >Home</NavLink>
        <NavLink to = "/about" className={(e)=>(e.isActive? "text-red-400" : "")}>About</NavLink>
        <NavLink to = "/recipe" className={(e)=>(e.isActive ? "text-red-400" : "")} >Create Recipe</NavLink>
        <NavLink to = "/favourite" className={(e)=>(e.isActive ? "text-red-400" : "")} >Favourite</NavLink>
        <NavLink to = "/updateRecipe/:id" className={(e)=>(e.isActive ? "text-red-400" : "")}>Update Recipe</NavLink>

    </div>
  )
}

export default Navbar
