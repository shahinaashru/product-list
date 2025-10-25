export default function Header() {
  return (
    <header className="bg-gray-900 text-white p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Product List</h1>
        <button
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => console.log("Cart clicked")}
        >
          Cart
        </button>
      </div>
    </header>
  );
}
