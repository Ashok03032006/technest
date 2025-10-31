import React, { useRef, useState } from 'react'
import './Home.css'
import Autoslider from '../slider/Autoslider'
import Best from '../slider/Best'


import laptops from '../objects/laptops'
import watchs from '../objects/watchs'

import watch from '/src/assets/slider/watch9-removebg-preview.png'
import headphones from '/src/assets/slider/headphone5-removebg-preview.png'
import vr from '/src/assets/slider/vr1-removebg-preview.png'
import laptop from '/src/assets/slider/laptop1-removebg-preview.png'
import console from "/src/assets/slider/console1-removebg-preview.png"
import earpods from '/src/assets/slider/earpod5-removebg-preview.png'
import speaker from '/src/assets/slider/speaker2-removebg-preview.png'




// watches



// headphones

import Head from '../slider/Head'
import Speaker from '../slider/Speaker'
import Earpods from '../slider/Earpods'
import Footer from '../navbar/Footer'
import { Link } from 'react-router-dom'
const Home = ({setproduct, bestref, aboutref}) => {
  const headref = useRef()
  const watchref = useRef()
  const earref = useRef()
  const lapref = useRef()
  const speakerref = useRef()
  const productref = useRef()




  const watchscroll = ()=>{
    watchref.current.scrollIntoView({
      behavior:"smooth"
    })
  }
  const headscroll = ()=>{
    headref.current.scrollIntoView({
      behavior:"smooth"
    })
  }
  const lapscroll = ()=>{
    lapref.current.scrollIntoView({
      behavior:"smooth"
    })
  }
  const speakerscroll =()=>{
    speakerref.current.scrollIntoView({
      behavior:"smooth"
    })
  }
  const earscroll = ()=>{
    earref.current.scrollIntoView({
      behavior:"smooth"
    })
  }

  const vrscroll = ()=>{
    alert("sorry! currently Vr's are not available will be added soon")
  }
  return (
    <div className='container'>
      <Autoslider headref={headref} watchref={watchref} earref={earref} lapref={lapref} speakerref={speakerref} />





      <div className="facilities">
        <div className="systems" data-aos="fade-up" data-aos-duration="500">
          <i class="fa-solid fa-truck-fast"></i>
          <p><span>Free Shipping</span> <br />Free shipping on all orders</p>
        </div>
        <div className="systems" data-aos="fade-up" data-aos-duration="1000">
          <i class="fa-solid fa-money-bill-1-wave"></i>
          <p><span>Money Gurantee</span> <br />30 Days Money Back</p>
        </div>
        <div className="systems" data-aos="fade-up" data-aos-duration="1500">
          <i class="fa-solid fa-headset"></i>
          <p><span>Online Support 24/7</span> <br />Technical support 24/7</p>
        </div>
        <div className="systems" data-aos="fade-up" data-aos-duration="2000">
          <i class="fa-solid fa-credit-card"></i>
          <p><span>Secure Payment</span> <br />All card accepted</p>
        </div>
      </div>
      <p className='tag' ref={bestref}>Best Selling Products</p>
      <Best setproduct={setproduct} />

      <div className="grid" >
        <div className="grid1">
          <div className="earpods" data-aos="zoom-in" data-aos-duration="1000" onClick={earscroll}>
            <div className="caption">
              <p>Enjoy</p>
              <p>With</p>
              <p>Earpods</p>

              <button className='btn' style={{color:"black"}}>Browse</button>

            </div>
            <div className='img' style={{ backgroundImage: `url(${earpods})` }}></div>
          </div>
          <div className="watch" data-aos="zoom-in" data-aos-duration="1000" onClick={watchscroll}>
            <div className="caption">
              <p>New</p>
              <p>Wear</p>
              <p>Gadgets</p>
              <button className='btn' style={{ backgroundColor: "white", color: "#D7B8AF" }}>Browse</button>
            </div>
            <div className='img' style={{ backgroundImage: `url(${watch})` }}></div>

            {/* <img src={watch} alt="" /> */}
          </div>
          <div className="laptop" data-aos="zoom-in" data-aos-duration="1000" onClick={lapscroll}>
            <div className="caption">
              <p>Trend</p>
              <p>Devices</p>
              <p>Laptop</p>
              <button className='btn' style={{ backgroundColor: "white", color: "#788066" }}>Browse</button>
            </div>
            <div className='img' style={{ backgroundImage: `url(${laptop})` }}></div>

            {/* <img src={laptop} alt="" /> */}
          </div>
        </div>
        <div className="grid2" ref={productref}>
          <div className="console" data-aos="zoom-in" data-aos-duration="1000" onClick={headscroll}>
            <div className="caption">
              <p>Best</p>
              <p>Gaming</p>
              <p>Console</p>
              <button className='btn' style={{ color: "#2A6666" }}>Browse</button>
            </div>
            <div className='img' style={{ backgroundImage: `url(${console})` }}></div>
            {/* <img src={console} alt="" /> */}
          </div>
          <div className="vr" data-aos="zoom-in" data-aos-duration="1000" onClick={vrscroll} >
            <div className="caption">
              <p>PLay</p>
              <p>Game</p>
              <p>Oculus</p>
              <button className='btn' style={{ backgroundColor: "white", color: "green" }}>Browse</button>
            </div>
            <div className='img' style={{ backgroundImage: `url(${vr})` }}></div>
            {/* <img src={vr} alt="" /> */}
          </div>

          <div className="speaker" data-aos="zoom-in" data-aos-duration="1000" onClick={speakerscroll}>
            <div className="caption">
              <p>New</p>
              <p>Amazing</p>
              <p>Speakers</p>
              <button className='btn' style={{ backgroundColor: "white", color: "blue" }}>Browse</button>
            </div>
            <div className='img' style={{ backgroundImage: `url(${speaker})` }}></div>

          </div>
        </div>


      </div>




      <p className='p-head' ref={lapref}>Laptops</p>
      <div className="laptops">
        {laptops?.map((item, index) => {

           return <Link to={`/order/${item.id}`} onClick={()=>setproduct(item)} key={index}><div data-aos="fade-up" data-aos-duration="1000" className="cards" >
            <div className="posters" style={{ backgroundImage: `url(${item.img})` }}></div>
            <div className="title">
              <p>{item.title.slice(0,10)}<br /> ₹{item.price}</p>
              <button>Shop</button>
            </div>
          </div></Link>
        })}
      </div>



      <p className='p-head' ref={earref}>Earpods</p>
      <Earpods setproduct={setproduct} />


      <p className='p-head' ref={watchref}>Watches</p>
      <div className="laptops">

        {watchs?.map((item, index)=>{
          
           return <Link to={`/order/${item.id}`} onClick={()=>setproduct(item)} key={index}> <div data-aos="fade-up" data-aos-duration="1000" className="cards">
              <div className="posters" style={{ backgroundImage: `url(${item.img})` }}></div>
              <div className="title">
                <p>{item.title} <br /> ₹{item.price}</p>
                <button>Shop</button>
              </div>
            </div></Link>
        })}
      
      </div>


      <div className="offer" data-aos="flip-up" data-aos-duration="1000">
        <div className="offer-left">
          <p>20% OFF</p>
          <span>FINE <br /> SMILE</span>
          <p>10 Aug to 30 Aug</p>
        </div>
        <div className="head" style={{ backgroundImage: `url(${headphones})` }}></div>
        <div className="offer-right">
          <p>Beats Solo</p>
          <span>Summer Sale</span>
          <p>Company that grow from 270 to 480 employee <br />
            in just 12 months</p>
          <button onClick={headscroll}>Shop</button>

        </div>
      </div>






      <p className='p-head' ref={headref}>Headphones</p>
      <Head setproduct={setproduct} />
      <p className='p-head' ref={speakerref}>Speakers</p>
      <Speaker setproduct={setproduct} />
      
      <p ref={aboutref}></p>
      <Footer setproduct={setproduct} bestref={bestref} productref={productref}/>
    </div>
  )
}

export default Home
