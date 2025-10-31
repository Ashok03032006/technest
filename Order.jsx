import React, { useEffect, useState } from 'react'
import './Order.css'



import watch from '/src/assets/watches/watch8.jpg'
import Recomanded from '../slider/Recomanded'
import Footer from '../navbar/Footer'
import { useParams } from 'react-router-dom'
const Order = ({product, setproduct}) => {
  const {id} = useParams()

  const [quantity, setquantity] = useState(1)

  useEffect(()=>{
    window.scrollTo({
      top:0,
      left:0,
      behavior:"smooth"
    })
  })

  function formatprice(value){
    return value.toLocaleString("en-IN")
  }

  const finalprice = document.querySelector(".finalprice")
  const handleorder = ()=>{
    const number = "919313888320"
    const msg = `Hello, I Want to order : ${quantity} Quantity of ${product.title}  `
    const encodemsg = encodeURIComponent(msg)
    const url = ` https://wa.me/${number}?text=${encodemsg};`
    window.open(url, "_blank")
  }
  return (
    <div>
      <div className="detail">
        <div className="images" style={{backgroundImage:`url(${product.img})`}}></div>
        <div className="placing">
              <h2>{product.title}</h2>
              <p>{product.detail}</p>
              <p>⭐⭐⭐⭐</p>
              <hr />
              <div className="colors">
                <h3>Colors:</h3>
                <div>
                  <label htmlFor="color"><input type="radio" name='color' />Black</label>
                  <label htmlFor="color"><input type="radio" name='color' />Neavy blue</label>
                  <label htmlFor="color"><input type="radio" name='color' />White</label>
                </div>
              </div>
                <div className="quantity">
                  <h3>Quantity:</h3>
                  <div className='q'>
                    <button onClick={()=>setquantity(quantity == 1?1:quantity - 1)}>-</button>
                    <p>{quantity}</p>
                    <button onClick={()=>setquantity(quantity+1)}>+</button>
                  </div>
                </div>
                <hr />
                <h2 className='finalprice'>₹ {formatprice(product.price * quantity)}</h2>
                <button className='order' onClick={handleorder}>Order Now</button>
        </div>
      </div>
      <Recomanded product={product} setproduct={setproduct}/>
      <Footer/> 
    </div>
  )
}

export default Order
