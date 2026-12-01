
return (
  <div className="min-h-screen bg-blue-950 p-6">

    <h1 className="text-4xl font-bold mb-8 text-center font-serif text-green-200">
      MY CART
    </h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

      {cart.map((product, index) => (
        <div
          className="bg-blue-600 m-3 border-4 border-white rounded-lg p-2"
          key={index}
        >

          <h2 className="text-center bg-yellow-300 text-lg font-bold text-blue-950">
            {product.title}
          </h2>

          <img
            src={product.thumbnail}
            width="200"
            className="mx-auto h-32 object-contain"
          />

          <p className="text-center text-white font-sans">
            {product.description}
          </p>

          <p className="text-center mt-2 text-yellow-300 font-sans font-bold">
            Price: ${product.price}
          </p>

        </div>
      ))}

    </div>

    {cart.length === 0 && (
      <p className="text-center text-white text-xl">
        Your cart is empty!
      </p>
    )}

  </div>
);
