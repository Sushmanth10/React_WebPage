import React from 'react'

function Cart({cart}) {
  return (
    <div>
      <div className="product-grid">
      {cart.map((item) => (
        <div className='Cards' key={item.id}>
          <img
            src={typeof item.image === 'string' ? item.image : Object.values(item.image)[0]}
            alt={item.name}
          />
          <h3>{item.name}</h3>
          <p>{item.category}</p>
          <p     className='productGridPrice'>₹{item.price}</p>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
    </div>
  )
}

export default Cart
