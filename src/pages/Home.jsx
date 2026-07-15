import ProductGrid from "../components/ProductGrid";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home">
      <h1>🛍 E-Commerce Store</h1>
      <p>Browse products and add them to your wishlists.</p>

      <ProductGrid />
    </div>
  );
}

export default Home;