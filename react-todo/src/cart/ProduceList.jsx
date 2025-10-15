import { useCart } from "./CartProvider";

const products = [
  { id: 1, name: "Laptop", price: 800 },
  { id: 2, name: "Headphones", price: 150 },
  { id: 3, name: "Keyboard", price: 100 },
];

const ProductList = () => {
  const { addItem } = useCart();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Products</h2>
      {products.map((p) => (
        <div key={p.id} className="border rounded-lg p-3 mb-3 flex justify-between items-center">
          <span>{p.name} - 💲{p.price}</span>
          <button
            onClick={() => addItem(p)}
            className="bg-blue-500 text-white px-3 py-1 rounded-lg"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList