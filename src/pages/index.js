"use client";
import Navbar from "../components/Navbar";
import styles from "../styles/main.module.css";

export default function Home() {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.hero}>
        <h1>Welcome to Our Store</h1>
        <p>Discover the best products at amazing prices</p>
        <button className={styles.shopBtn}>Shop Now</button>
      </section>

      {/* Categories */}
      <section className={styles.section}>
        <h2>Categories</h2>
        <div className={styles.grid}>
          <div className={styles.card}>Electronics</div>
          <div className={styles.card}>Fashion</div>
          <div className={styles.card}>Home</div>
          <div className={styles.card}>Beauty</div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.section}>
        <h2>Featured Products</h2>
        <div className={styles.grid}>
          <div className={styles.product}>Product 1</div>
          <div className={styles.product}>Product 2</div>
          <div className={styles.product}>Product 3</div>
          <div className={styles.product}>Product 4</div>
        </div>
      </section>
    </div>
  );
}