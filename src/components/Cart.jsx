import React from 'react'
import { Link } from 'react-router-dom'

export default function Cart({ cart, setCart }) {
  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p>₹ {item.price}</p>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
              <hr/>
            </div>
          ))}
          <h3>Total: ₹ {total.toFixed(2)}</h3>
        </>
      )}
      <Link to="/">Continue Shopping</Link>
    </div>
  )
}