import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const WishlistContext = createContext(null);

function loadWishlist() {
  try {
    return JSON.parse(localStorage.getItem('royalNestWishlist')) || [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(loadWishlist);

  useEffect(() => {
    localStorage.setItem('royalNestWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const value = useMemo(
    () => ({
      wishlist,
      count: wishlist.length,
      addItem: (item) =>
        setWishlist((current) => (current.some((entry) => entry.id === item.id) ? current : [...current, item])),
      removeItem: (id) => setWishlist((current) => current.filter((item) => item.id !== id)),
      clearWishlist: () => setWishlist([]),
    }),
    [wishlist],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }
  return context;
}