export const mergeWishlists = (wishlistA, wishlistB) => {
  const merged = [];
  const seen = new Set();

  [...wishlistA, ...wishlistB].forEach((item) => {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      merged.push(item);
    }
  });

  return merged;
};