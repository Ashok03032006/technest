import React, { useRef, useState } from 'react'
import { Route, BrowserRouter as Router, Routes  } from 'react-router-dom'
import Home from './home/Home.jsx'
import Nav from './navbar/Nav.jsx'
import Order from './order/Order.jsx'
import Login from './order/Login.jsx'


const App = () => {
    const [product, setproduct] = useState(null)
    const bestref = useRef()
    const aboutref = useRef()
  return (
    <Router>
      <Nav bestref={bestref} aboutref={aboutref}/>
      <Routes>
        <Route path='/' element={<Home setproduct={setproduct} bestref={bestref} aboutref={aboutref}/>} />
        <Route path='/order/:id' element={<Order product={product} setproduct={setproduct}/>} />
        <Route path='/Login' element={<Login/>}/>
      </Routes>
    </Router>
    
  )
}

export default App

