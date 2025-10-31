import React from 'react'

import watchs from '../objects/watchs'
import speaker from '../objects/Speaker'
import headphone from '../objects/Headphone'
import laptops from '../objects/laptops'
import earbuds from '../objects/Earbuds'
import { Link } from 'react-router-dom'


const Recomanded = ({product, setproduct}) => {
    let allproducts = []

    if(product.category === 'laptop'){
        allproducts = laptops;
    }
    else if(product.category === 'watch'){
        allproducts = watchs;
    }
    else if(product.category === 'headphone'){
        allproducts = headphone;
    }
    else if(product.category === 'earbuds'){
        allproducts = earbuds;
    }
    else if(product.category === 'speaker'){
        allproducts = speaker;
    }

    const scrolltop = ()=>{
        window.scrollTo({
            top:0,
            left:0,
            behavior:"smooth"
        })
    }
    return (
        <div>
            <p className='p-head'>Similar products</p>
            <div className="laptops">

                {allproducts?.map((item, index) => {

                    return <Link to={`/order/${item.id}`} onClick={()=>setproduct(item)} key={index}><div className="cards" data-aos="fade-up" data-aos-duration="1000">
                        <div className="posters" onClick={scrolltop} style={{ backgroundImage: `url(${item.img})` }}></div>
                        <div className="title">
                            <p>{item.title.slice(0,10)} <br /> ₹1,20,999</p>
                            <button>Shop</button>
                        </div>
                    </div></Link>
                })}

            </div>
        </div>
    )
}

export default Recomanded
