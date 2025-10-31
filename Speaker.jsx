import React from 'react'

import './Best.css'


import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Pagination, Navigation } from 'swiper/modules';

import speaker from '../objects/Speaker';
import { Link } from 'react-router-dom';



const Speaker = ({setproduct}) => {
    return (
        <div>
            <Swiper
                slidesPerView={6}
                spaceBetween={10}
                navigation={true}
                breakpoints={{
                    200:{
                         slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    300:{
                         slidesPerView: 3,
                        spaceBetween: 20,
                    },
                    400:{
                         slidesPerView: 3,
                        spaceBetween: 20,
                    },
                    640: {
                        slidesPerView: 3,
                        spaceBetween: 20,
                    },
                    768: {
                        slidesPerView: 3,
                        spaceBetween: 40,
                    },
                    1024: {
                        slidesPerView: 6,
                        spaceBetween: 50,
                    },
                }}
                modules={[Navigation]}
                className="best-seller"
            >

                {speaker?.map((item,index)=>{
                    
                   return <SwiperSlide key={index}><Link to={`/order/${item.id}`} onClick={()=>setproduct(item)} ><div data-aos="fade-left" data-aos-duration="1000" className="card" style={{ backgroundImage: `url(${item.img})` }} >
                        <p>{item.title.slice(0,10)} </p>
                        <p>₹{item.price}</p>
                        <button>Buy Now</button>
                    </div></Link></SwiperSlide>
                })}
               

            </Swiper>
        </div>
    )
}

export default Speaker
