import "../styles/Wishlist.css";

function Wishlist({
  title,
  items,
  removeItem,
}) {
  return (
    <div className="wishlist">

      <h2>{title}</h2>

      {items.length === 0 ? (
        <p>No products</p>
      ) : (
        items.map((item) => (
          <div
            key={item.id}
            className="wishlist-item"
          >
            <img
              src={item.image}
              alt={item.title}
            />

            <div>

              <h4>{item.title}</h4>

              <p>₹{item.price}</p>

            </div>

            {removeItem && (
              <button
                onClick={() =>
                  removeItem(item.id)
                }
              >
                Remove
              </button>
            )}

          </div>
        ))
      )}

    </div>
  );
}

export default Wishlist;