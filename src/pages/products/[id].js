import Navbar from "../../components/Navbar";
import { useRouter } from "next/router";

export default function ProductDetail({ product }) {
  const router = useRouter();

  // 🛒 Add to cart
  const addToCart = () => {
    const existing = JSON.parse(localStorage.getItem("cart")) || [];
    existing.push(product);
    localStorage.setItem("cart", JSON.stringify(existing));
    alert("Added to cart 🛒");
  };

  // ⚡ Buy now
  const handleBuyNow = () => {
    alert("Proceeding to checkout...");
    // router.push("/checkout");
  };

  // ⏳ Loading fallback
  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      <Navbar />

      <div style={{ padding: "2rem" }}>
        <button onClick={() => router.back()}>⬅ Back</button>

        <h1>{product.title}</h1>

        <img
          src={product.thumbnail}  // ✅ fixed
          alt={product.title}
          style={{ width: "220px", margin: "1rem 0" }}
        />

        <p>{product.description}</p>

        <h2>₹{product.price}</h2>

        <button onClick={addToCart}>Add to Cart</button>

        <button
          onClick={handleBuyNow}
          style={{
            marginLeft: "10px",
            background: "green",
            color: "white",
            padding: "6px 10px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Buy Now
        </button>
      </div>
    </>
  );
}

// ✅ Server-side data fetching
export async function getServerSideProps({ params }) {
  const { id } = params; // 🔥 FIX (important)

  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await res.json();

  return {
    props: { product },
  };
}