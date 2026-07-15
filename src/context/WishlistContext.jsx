import { createContext, useContext, useEffect, useState } from "react";

import { loadWishlist, saveWishlist } from "../utils/localStorage";

import { mergeWishlists } from "../utils/mergeWishlist";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistA, setWishlistA] = useState(
    loadWishlist("wishlistA")
  );

  const [wishlistB, setWishlistB] = useState(
    loadWishlist("wishlistB")
  );

  const [mergedWishlist, setMergedWishlist] = useState(
    loadWishlist("mergedWishlist")
  );

  const [toast, setToast] = useState("");

  useEffect(() => {
    saveWishlist("wishlistA", wishlistA);
  }, [wishlistA]);

  useEffect(() => {
    saveWishlist("wishlistB", wishlistB);
  }, [wishlistB]);

  useEffect(() => {
    saveWishlist("mergedWishlist", mergedWishlist);
  }, [mergedWishlist]);

  const addToWishlistA = (product) => {
  const exists = wishlistA.find((item) => item.id === product.id);

  if (!exists) {
    setWishlistA([...wishlistA, product]);

    setToast(`✅ ${product.title} added to Wishlist A`);

    setTimeout(() => {
      setToast("");
    }, 2000);
  } else {
    setToast(`⚠️ ${product.title} is already in Wishlist A`);

    setTimeout(() => {
      setToast("");
    }, 2000);
  }
};

 const addToWishlistB = (product) => {
  const exists = wishlistB.find((item) => item.id === product.id);

  if (!exists) {
    setWishlistB([...wishlistB, product]);

    setToast(`✅ ${product.title} added to Wishlist B`);

    setTimeout(() => {
      setToast("");
    }, 2000);
  } else {
    setToast(`⚠️ ${product.title} is already in Wishlist B`);

    setTimeout(() => {
      setToast("");
    }, 2000);
  }
};

const removeFromWishlistA = (id) => {
  const product = wishlistA.find((item) => item.id === id);

  setWishlistA(wishlistA.filter((item) => item.id !== id));

  setToast(`🗑️ ${product.title} removed from Wishlist A`);

  setTimeout(() => {
    setToast("");
  }, 2000);
};
const removeFromWishlistB = (id) => {
  const product = wishlistB.find((item) => item.id === id);

  setWishlistB(wishlistB.filter((item) => item.id !== id));

  setToast(`🗑️ ${product.title} removed from Wishlist B`);

  setTimeout(() => {
    setToast("");
  }, 2000);
};
  const mergeLists = () => {
    const merged = mergeWishlists(wishlistA, wishlistB);

    setMergedWishlist(merged);

setToast(
  `🎉 Successfully merged ${wishlistA.length} + ${wishlistB.length} products`
);
    setTimeout(() => {
      setToast("");
    }, 3000);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistA,
        wishlistB,
        mergedWishlist,

        addToWishlistA,
        addToWishlistB,

        removeFromWishlistA,
        removeFromWishlistB,

        mergeLists,

        toast,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);