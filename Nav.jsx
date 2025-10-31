import React from 'react'
import './Nav.css'
import logo from '/src/assets/logo-technest.png'
import { Link } from 'react-router-dom'

const Nav = ({bestref, aboutref}) => {

  const shopscroll = ()=>{
    bestref.current.scrollIntoView({
      behavior:"smooth"
    })
  }

  const aboutscroll =()=>{
    aboutref.current.scrollIntoView({
      behavior:"smooth"
    })
  }
  return (
    <div className='nav'>
      <div className="nav-left">
        <Link to={'/'}><img src={logo} alt="" /></Link>
        <Link to={'/'}><p data-aos="fade-down" data-aos-duration="500">Home</p></Link>
        <p onClick={shopscroll} data-aos="fade-down" data-aos-duration="1000" >Shop</p>
        <p onClick={aboutscroll} data-aos="fade-down" data-aos-duration="1500">About us</p>
      </div>
      <div className="nav-right">
        
        <Link to={'/Login'}><p>Login</p></Link>
      </div>

    </div>
  )
}

export default Nav
