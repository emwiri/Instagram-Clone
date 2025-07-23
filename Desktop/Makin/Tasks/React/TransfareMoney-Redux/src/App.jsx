import React from 'react'
import Sign from './Pages/Sign'
import { Route, Routes } from 'react-router-dom'
import WalletBalance from './Pages/WalletBalance'
import History from './Pages/History'
import Navbar from './Pages/Navbar'

export default function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Sign />}/>
      <Route path='/balance' element={<WalletBalance />} />
      <Route path='/history' element={<History/>}/>
    </Routes>
    
    </>
  )
}
