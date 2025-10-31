import React from 'react'
import './Best.css'


import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Pagination, Navigation } from 'swiper/modules';

import watchs from '../objects/watchs';
import laptops from '../objects/laptops';
import headphone from '../objects/Headphone';
import speaker from '../objects/Speaker';
import earbuds from '../objects/Earbuds';




// import headphone from '/src/assets/headphones/headphone2.jpg'
import watch from '/src/assets/watches/watch8.jpg'
import laptop from '/src/assets/laptops/laptop6.jpg'
import watch2 from '/src/assets/watches/watch1.jpg'
// import speaker from '/src/assets/speakers/speaker5.jpg'
import headphone2 from "/src/assets/headphones/headphones9.jpg"
import { Link } from 'react-router-dom';
import { Autoplay } from 'swiper/modules';

const Best = ({ setproduct }) => {
    return (
        <div>
            <Swiper
                modules={[Autoplay,Navigation]}
                autoplay={{
                    delay: 2000,          // 2 sec
                    disableOnInteraction: false,
                }}
                loop={true}
                direction="horizontal"
                slidesPerView={6}
                spaceBetween={10}
                navigation={true}
                breakpoints={{

                    200: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    300: {
                        slidesPerView: 3,
                        spaceBetween: 20,
                    },
                    400: {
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
                // modules={[Navigation, Autoplay]}
                className="best-seller"
            >

                {headphone?.filter(i => i.id === 2).map((item, index) => {
                    return <SwiperSlide key={index}><Link to={`/order/${item.id}`} onClick={() => setproduct(item)}><div data-aos="fade-left" data-aos-duration="500" className="card" style={{ backgroundImage: `url(${item.img})` }} >
                        <p>{item.title.slice(0, 20)} </p>
                        <p>₹{item.price}</p>
                        <button>Buy Now</button>
                    </div></Link></SwiperSlide>
                })}
                {laptops?.filter(i => i.id === 6).map((item, index) => {
                    return <SwiperSlide key={index}><Link to={`/order/${item.id}`} onClick={() => setproduct(item)}><div data-aos="fade-left" data-aos-duration="900" className="card" style={{ backgroundImage: `url(${item.img})` }} >
                        <p>{item.title.slice(0, 10)} </p>
                        <p>₹{item.price}</p>
                        <button>Buy Now</button>
                    </div></Link></SwiperSlide>
                })}
                {watchs?.filter(i => i.id === 9).map((item, index) => {
                    return <SwiperSlide key={index}><Link to={`/order/${item.id}`} onClick={() => setproduct(item)}><div data-aos="fade-left" data-aos-duration="1300" className="card" style={{ backgroundImage: `url(${item.img})` }} >
                        <p>{item.title.slice(0, 10)} </p>
                        <p>₹{item.price}</p>
                        <button>Buy Now</button>
                    </div></Link></SwiperSlide>
                })}


                {headphone?.filter(i => i.id === 8).map((item, index) => {
                    return <SwiperSlide key={index}><Link to={`/order/${item.id}`} onClick={() => setproduct(item)}><div className="card" data-aos="fade-left" data-aos-duration="1700" style={{ backgroundImage: `url(${item.img})` }} >
                        <p>{item.title.slice(0, 10)} </p>
                        <p>₹{item.price}</p>
                        <button>Buy Now</button>
                    </div></Link></SwiperSlide>
                })}


                {speaker?.filter(i => i.id === 5).map((item, index) => {
                    return <SwiperSlide key={index}><Link to={`/order/${item.id}`} onClick={() => setproduct(item)}><div data-aos="fade-left" data-aos-duration="2100" className="card" style={{ backgroundImage: `url(${item.img})` }} >
                        <p>{item.title.slice(0, 10)} </p>
                        <p>₹{item.price}</p>
                        <button>Buy Now</button>
                    </div></Link></SwiperSlide>
                })}



                {headphone?.filter(i => i.id === 4).map((item, index) => {
                    return <SwiperSlide key={index}><Link to={`/order/${item.id}`} onClick={() => setproduct(item)}><div data-aos="fade-left" data-aos-duration="2400" className="card" style={{ backgroundImage: `url(${item.img})` }} >
                        <p>{item.title.slice(0, 10)} </p>
                        <p>₹{item.price}</p>
                        <button>Buy Now</button>
                    </div></Link></SwiperSlide>
                })}


                {watchs?.filter(i => i.id === 1).map((item, index) => {
                    return <SwiperSlide key={index}><Link to={`/order/${item.id}`} onClick={() => setproduct(item)}><div data-aos="fade-left" data-aos-duration="2800" className="card" style={{ backgroundImage: `url(${item.img})` }} >
                        <p>{item.title.slice(0, 10)} </p>
                        <p>₹{item.price}</p>
                        <button>Buy Now</button>
                    </div></Link></SwiperSlide>
                })}


                {watchs?.filter(i => i.id === 5).map((item, index) => {
                    return <SwiperSlide key={index}><Link to={`/order/${item.id}`} onClick={() => setproduct(item)}><div data-aos="fade-left" data-aos-duration="3200" className="card" style={{ backgroundImage: `url(${item.img})` }} >
                        <p>{item.title.slice(0, 10)} </p>
                        <p>₹{item.price}</p>
                        <button>Buy Now</button>
                    </div></Link></SwiperSlide>
                })}



                {earbuds?.filter(i => i.id === 6).map((item, index) => {
                    return <SwiperSlide key={index}><Link to={`/order/${item.id}`} onClick={() => setproduct(item)}><div data-aos="fade-left" data-aos-duration="3400" className="card" style={{ backgroundImage: `url(${item.img})` }} >
                        <p>{item.title.slice(0, 10)} </p>
                        <p>₹{item.price}</p>
                        <button>Buy Now</button>
                    </div></Link></SwiperSlide>
                })}

            </Swiper>
        </div>
    )
}

export default Best
