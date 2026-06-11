import { Navigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext.jsx';

export default function ProtectedRoute({ children }) {
  const { count } = useWishlist();
  return count > 0 ? children : <Navigate to="/dining" replace state={{ message: 'Add a dining item to view your wishlist.' }} />;
}