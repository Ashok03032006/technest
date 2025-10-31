import React from 'react'
import './Footer.css'
import logo from '/src/assets/logo-technest.png'

const Footer = ({bestref, productref}) => {
    const productscroll = ()=>{
        productref.current.scrollIntoView({
            behavior:"smooth"
        })
    }
    const shopscroll = ()=>{
        bestref.current.scrollIntoView({
            behavior:"smooth"
        })
    }
    const topscroll =()=>{
        window.scrollTo({
            top:0,
            left:0,
            behavior:"smooth"
        });
    };
    return (
        <div className='footer'>
            <div className="greet">
                <div className="info">
                    <img data-aos="flip-up" data-aos-duration="1000" src={logo} alt="Technest" />
                    <p>TechNest — Your trusted tech e-commerce partner since 2021, <br /> delivering the latest gadgets, electronics, <br /> and accessories with quality, speed, and unbeatable value.</p>
                </div>
                <div className="ft-right">
                    <p onClick={productscroll} data-aos="fade-up" data-aos-duration="500">Products</p>
                    <p onClick={shopscroll} data-aos="fade-up" data-aos-duration="1000">Shop</p>
                    <p onClick={topscroll} data-aos="fade-up" data-aos-duration="1500">Home</p>
                    <p data-aos="fade-up" data-aos-duration="2000">Contact us</p>
                </div>






            </div>

            <hr />
            <p>© 2025 TechNest. All rights reserved.</p>
        </div>
    )
}

export default Footer
