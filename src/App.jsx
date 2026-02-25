import React from 'react'
import Mainroutes from './routes/Mainroutes'
import Navbar from './components/Navbar'

const App = () => {
  return (
      <div className='py-10 px-[10%] h-screen w-screen bg-gray-800 font-thin text-white'>
        <Navbar/>
        <Mainroutes/>      
      </div>
  )
}

export default App