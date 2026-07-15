import Wishlist from "../components/Wishlist";
import Toast from "../components/Toast";
import { useWishlist } from "../context/WishlistContext";

function WishlistPage() {
  const {
    wishlistA,
    wishlistB,
    mergedWishlist,
    removeFromWishlistA,
    removeFromWishlistB,
    mergeLists,
  } = useWishlist();

  return (
    <div className="wishlist-page">

      <Toast />

      <h1>❤️ My Wishlists</h1>

      <div className="wishlist-container">

        <Wishlist
          title="Wishlist A"
          items={wishlistA}
          removeItem={removeFromWishlistA}
        />

        <Wishlist
          title="Wishlist B"
          items={wishlistB}
          removeItem={removeFromWishlistB}
        />

      </div>

      <div className="merge-section">

        <button
          className="merge-btn"
          onClick={mergeLists}
        >
          🔀 Merge Wishlists
        </button>

      </div>

      <Wishlist
        title="Merged Wishlist"
        items={mergedWishlist}
      />

    </div>
  );
}

export default WishlistPage;