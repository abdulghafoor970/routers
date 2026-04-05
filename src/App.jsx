import React from 'react'
import ReactRouters from './Routers/ReactRouters'
import Navbar from './Components/Navbar'
import Login from './Components/Login'

const App = () => {
  return (
    <>
    <Navbar/>
    <ReactRouters/>
    <Login/>
    
    </>
  )
}

export default App