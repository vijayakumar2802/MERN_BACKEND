function ProductCard({ title, children }) {
    return (
        <div className="rounded-xl border bg-white p-4 shadow-md hover:shadow-xl transition">

      <h2 className="text-xl font-bold text-gray-800 mb-3">
        {title}
      </h2>

      {children}

    </div>
    );
}

export default ProductCard;