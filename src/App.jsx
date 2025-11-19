import React from 'react'
import Mainroutes from './routes/Mainroutes'
import Navbar from './Components/Navbar'

const App = () => {
  return (
    <div>
      <div className='flex items-center justify-between p-2'>

        <div className='flex items-center gap-5'>
          <img className='h-30' src="https://i.pinimg.com/736x/f5/7e/6f/f57e6f1b4650633f3b5730c1144fab99.jpg" alt="" />
          <h1 className='text-center text-4xl  font-semibold  font-serif'>QuickBites</h1>
        </div>


      <Navbar />
      </div>
      <Mainroutes />
    </div>
  )
}

export default App
