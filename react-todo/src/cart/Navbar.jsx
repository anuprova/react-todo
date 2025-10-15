import { useCart } from "./CartProvider";

const Navbar = () => {
  const { totalItems } = useCart();

  return (
    <nav className="bg-gray-800 text-white flex justify-between items-center px-6 py-3">
      <h1 className="font-bold text-lg">🛍️ MyShop</h1>
      <div>Cart Items: <strong>{totalItems}</strong></div>
    </nav>
  );
};

export default Navbar;