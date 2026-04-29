"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import styles from "../styles/cart.module.css";


export default function Cart() {
  const [cart, setCart] = useState([]);

  // Load cart safely
  useEffect(() => {
    try {
      const data = localStorage.getItem("cart");
      const parsed = data ? JSON.parse(data) : [];
      setCart(parsed);
    } catch (e) {
      setCart([]);
    }
  }, []);

  // Remove item
  const removeItem = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  // Total
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
  <div className={styles.grid}> <Navbar/>
  {cart.map((item, index) => (
    <div key={index} className={styles.card}>
      
      <div className={styles.imageWrapper}>
        <img
          src={item.thumbnail}
          alt={item.title}
          className={styles.image}
        />
      </div>

      <h3 className={styles.titleText}>{item.title}</h3>

      <p className={styles.price}>₹{item.price}</p>

      <button
        className={styles.removeBtn}
        onClick={() => removeItem(index)}
      >
        Remove
      </button>
      <div className={styles.summary}>
  <h2 className={styles.total}>Total: ₹{total.toFixed(2)}</h2>

  <div className={styles.actions}>
    <button className={styles.clearBtn} onClick={clearCart}>
      Empty Cart
    </button>

    <button className={styles.checkoutBtn}>
      Checkout
    </button>
  </div>
</div>

    </div>
  ))}
</div>
  );
}