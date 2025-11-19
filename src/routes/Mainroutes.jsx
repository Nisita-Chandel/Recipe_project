import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Components/Home'
import About from '../Components/About'
import Favourite from '../Components/Favourite'
import Recipe from '../Components/Recipe'

import UpdateRecipe from '../Components/UpdateRecipe'


const Mainroutes = () => {
  return (
    <Routes>
        <Route path='/' element = {<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/recipe' element = {<Recipe/>}></Route>
        <Route path='/favourite' element = {<Favourite/>}></Route>
        <Route path='/update/:id' element = {<UpdateRecipe/>}></Route>
    </Routes>
      
  )
}

export default Mainroutes
