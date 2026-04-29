"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../../styles/page.module.css";
import Navbar from "@/components/Navbar";

export default function Products() {
  const [products, setProducts] = useState([]);
  const router = useRouter();

  const search = router.query.search || ""; // ✅ correct way

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products)); // ✅ FIX HERE
  }, []);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart 🛒");
  };

  return (
    <div className={styles.container}>
      <Navbar/>
      <h1>Products</h1>

      {search && <p>Showing results for: "{search}"</p>}

      <div className={styles.grid}>
        {filteredProducts.map((p) => (
          <div key={p.id} className={styles.card}>
            <img src={p.thumbnail} className={styles.image} /> {/* ✅ FIX */}

            <h3 className={styles.title}>{p.title}</h3>

            <p className={styles.price}>₹{p.price}</p>

            <button className={styles.btn} onClick={() => addToCart(p)}>
              Add to Cart
            </button>

            <Link href={`/products/${p.id}`} className={styles.link}>
              View Details
            </Link>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && <p>No products found 😢</p>}
    </div>
  );
}