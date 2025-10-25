export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="border rounded-lg p-4 flex flex-col items-center bg-white shadow">
      <img
        src={product.image}
        alt={product.name}
        className="w-32 h-32 object-cover mb-2"
      />
      <h2 className="font-semibold">{product.name}</h2>
      <p className="text-gray-500">{product.category}</p>
      <p className="font-bold">${product.price}</p>
      <p>Rating: {product.rating}</p>
      <button
        className="mt-2 bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded"
        onClick={() => onAddToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}
