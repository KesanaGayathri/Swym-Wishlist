export const loadWishlist = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

export const saveWishlist = (key, wishlist) => {
  localStorage.setItem(key, JSON.stringify(wishlist));
};