import { useCart } from "./CartProvider";

const Cart = () => {
  const { items, increaseQty, decreaseQty, removeItem, totalPrice } = useCart();

  if (items.length === 0)
    return <p className="p-4 text-gray-500">🛒 Cart is empty</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Your Cart</h2>
      {items.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border p-3 mb-2 rounded-lg"
        >
          <span>
            {item.name} (x{item.qty}) — 💲{item.price * item.qty}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => decreaseQty(item.id)}
              className="px-2 bg-gray-300 rounded"
            >
              -
            </button>
            <button
              onClick={() => increaseQty(item.id)}
              className="px-2 bg-gray-300 rounded"
            >
              +
            </button>
            <button
              onClick={() => removeItem(item.id)}
              className="px-2 bg-red-500 text-white rounded"
            >
              ❌
            </button>
          </div>
        </div>
      ))}
      <h3 className="font-semibold text-right mt-3">Total: 💲{totalPrice}</h3>
    </div>
  );
};

export default Cart;