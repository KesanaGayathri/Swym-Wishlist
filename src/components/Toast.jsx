import { useWishlist } from "../context/WishlistContext";

function Toast() {
  const { toast } = useWishlist();

  if (!toast) return null;

  return (
    <div className="toast">
      {toast}
    </div>
  );
}

export default Toast;