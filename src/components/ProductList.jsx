import ProductCard from "./ProductCard";

function ProductList({ products }) {

  return (
    <div className="product-grid">

      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      )}

    </div>
  );
}

export default ProductList;