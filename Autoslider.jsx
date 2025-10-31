import React from 'react'
import './Autoslider.css'



// slider imports
import watch from '/src/assets/slider/watch9-removebg-preview.png'
import headphones from '/src/assets/slider/headphone5-removebg-preview.png'
import vr from '/src/assets/slider/vr1-removebg-preview.png'
import laptop from '/src/assets/slider/laptop1-removebg-preview.png'
import earpods from '/src/assets/slider/earpod5-removebg-preview.png'

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const Autoslider = ({watchref, lapref, headref, earref, speakerref}) => {

    const headscroll = ()=>{
        headref.current.scrollIntoView({
            behavior:'smooth'
        })
    }
    const lapscroll =()=>{
        lapref.current.scrollIntoView({
            behavior:"smooth"
        })
    }
    const earscroll =()=>{
        earref.current.scrollIntoView({
            behavior:"smooth"
        })
    }
    const speakerscroll = ()=>{
        speakerref.current.scrollIntoView({
            behavior:"smooth"
        })
    }
    const watchscroll =()=>{
        watchref.current.scrollIntoView({
            behavior:"smooth"
        })
    }
    return (
        <div>
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Autoplay, Pagination, Navigation]}
                className="swiper"
            >
                <SwiperSlide><div className='Aslider'  onClick={headscroll}>
                    <div className="text">
                        <p>Beats Solo</p>
                        <h3>Wireless</h3>
                        <h1>Headphones</h1>
                        <button >Shop Now <i class="fa-solid fa-arrow-right"></i></button>
                    </div>
                    <div className="poster" style={{ backgroundImage: `url(${headphones})` }}></div>
                </div></SwiperSlide>
                <SwiperSlide><div className='Aslider' onClick={earscroll}>
                    <div className="text">

                        <h3>Enjoy With</h3>
                        <h1>Earpods</h1>
                        <button >Shop Now <i class="fa-solid fa-arrow-right"></i></button>
                    </div>
                    <div className="poster" style={{ backgroundImage: `url(${earpods})` }}></div>
                </div></SwiperSlide>
                <SwiperSlide><div className='Aslider' onClick={lapscroll}>
                    <div className="text">

                        <h3>Trend Devices</h3>
                        <h1>Laptop</h1>
                        <button>Shop Now <i class="fa-solid fa-arrow-right"></i></button>
                    </div>
                    <div className="poster" style={{ backgroundImage: `url(${laptop})` }}></div>
                </div></SwiperSlide>
                <SwiperSlide><div className='Aslider' onClick={watchscroll}>
                    <div className="text">

                        <h3>New Wear</h3>
                        <h1>Gadgets</h1>
                        <button>Shop Now <i class="fa-solid fa-arrow-right"></i></button>
                    </div>
                    <div className="poster" style={{ backgroundImage: `url(${watch})` }}></div>
                </div></SwiperSlide>
                <SwiperSlide><div className='Aslider' onClick={speakerscroll}>
                    <div className="text">

                        <h3>Play Game</h3>
                        <h1>Oculus</h1>
                        <button>Shop Now <i class="fa-solid fa-arrow-right"></i></button>
                    </div>
                    <div className="poster" style={{ backgroundImage: `url(${vr})` }}></div>
                </div></SwiperSlide>
            </Swiper>
        </div>
    )
}

export default Autoslider
