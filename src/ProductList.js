import React from "react";

function ProductList({ products }) {

  return (
    <div className="product-grid">

      {products.length === 0 ? (
        <p>No products found</p>
      ) : (

        products.map((product) => (

          <div key={product.id} className="product-card">

            <img
              src={require(`./images/${product.image}`)}
              alt={product.name}
            />

            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <b>₹{product.price}</b>

          </div>

        ))

      )}

    </div>
  );
}

export default ProductList;