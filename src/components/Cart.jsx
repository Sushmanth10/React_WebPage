import React from 'react'
import './Cart.css'

import { Link } from 'react-router-dom';

function Cart({ cart, setCart }) {
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity ?? 1), 0
  );
  function Increment(id) {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? { ...item, quantity: (item.quantity ?? 1) + 1 }
          : item
      )
    );
  }

  function Decrement(id) {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, (item.quantity ?? 1) - 1) }
          : item
      )
    );
  }

  function deleteFnc(id) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  }

  return (
    <>
      <div className="cart-page">
        <div className="cart-grid">{
          cart.map((item) => (
            <article className="cart-card" key={item.id}>
              <div className="cart-image-wrap">
                <img src={typeof item.image === 'string' ? item.image : Object.values(item.image)[0]} alt={item.name} />
              </div>
              <div className="cart-card-content">
                <span className="cart-category">{item.category}</span>
                <h3>{item.name}</h3>
                <p className="cart-description">{item.description}</p>
                <div className="cart-card-footer">
                  <p className="cart-price">₹{item.price * (item.quantity ?? 1)}</p>
                  <div className="item-actions">
                    <div className="quantity-control">
                      <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => Decrement(item.id)}>-</button>
                      <span>{item.quantity ?? 1}</span>
                      <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => Increment(item.id)}>+</button>
                    </div>
                    <button type="button" className="delete-btn" aria-label={`Remove ${item.name} from cart`} onClick={() => deleteFnc(item.id)}>
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className='total_check'>
        <div className='total_div_Containers'>
          <span className='SubTotal_basic_text'>
            Subtotal: &nbsp;&nbsp;&nbsp;&nbsp; <span className='subtotal_rs'>Rs.  <span className='subtotal_total'>{total}/-</span></span>
          </span>
          <p>Shipping, taxes, and discounts will be calculated at checkout.</p>
          <div className='btn_containers'>
            <button className='btn_cart1'>
              <Link className="LinkTag" to="/services">Update Cart</Link>
            </button>
            <button className='btn_cart2'>
              <Link to="/services/cart/checkout" className='CheckOut_Btn'>Check Out</Link></button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Cart
