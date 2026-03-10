function ProductCard({ product }) {
  return (
    <div className="product-card">

      <img
        src={require(`../images/${product.image}`)}
        alt={product.name}
      />

      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <b>₹{product.price}</b>

    </div>
  );
}

export default ProductCard;