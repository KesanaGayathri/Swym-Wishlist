import { useWishlist } from "../context/WishlistContext";
import "../styles/ProductCard.css";

function ProductCard({ product }) {
  const { addToWishlistA, addToWishlistB } = useWishlist();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />

      <h3>{product.title}</h3>

      <p className="category">{product.category}</p>

      <h2>₹{product.price}</h2>

      <div className="buttons">
        <button
          className="btn-a"
          onClick={() => addToWishlistA(product)}
        >
          ❤️ Wishlist A
        </button>

        <button
          className="btn-b"
          onClick={() => addToWishlistB(product)}
        >
          💙 Wishlist B
        </button>
      </div>
    </div>
  );
}

export default ProductCard;