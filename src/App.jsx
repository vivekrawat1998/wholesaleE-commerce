
import React from 'react'
import './App.css'
import './index.css';
import { Routes, Route } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Layout from './layout/Layout'
import Detailpage from './pages/Detailpage';
import Checkout from './components/checkout/Checkout';

function App() {

  return (
    <>
      <div className=' '>




        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Homepage />} />
            <Route path="/kurti/:id" element={<Detailpage />} />
            <Route path="/checkout" element={<Checkout />} />
          </Route>
        </Routes>
      </div>
    </>
  )
}

export default App
