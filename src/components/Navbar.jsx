import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import "../styles/Navbar.css";

function Navbar() {
  const {
    wishlistA,
    wishlistB,
    mergedWishlist,
  } = useWishlist();

  return (
    <nav className="navbar">

      <h2>🛍 Wishlist Store</h2>

      <div>

        <Link to="/">Home</Link>

        <Link to="/wishlist">
          Wishlist
        </Link>

      </div>

      <div className="counts">

        <span>A : {wishlistA.length}</span>

        <span>B : {wishlistB.length}</span>

        <span>Merged : {mergedWishlist.length}</span>

      </div>

    </nav>
  );
}

export default Navbar;