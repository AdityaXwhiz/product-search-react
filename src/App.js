import React, { useState } from "react";
import "./styles.css";
import ProductList from "./ProductList";

const products = [
 { id: 1, name: "Laptop", category: "Electronics", price: 60000, image: "laptop.jpg" },
 { id: 2, name: "Headphones", category: "Electronics", price: 2000, image: "headphones.jpg" },
 { id: 3, name: "T-shirt", category: "Clothing", price: 800, image: "t-shirt.jpg" },
 { id: 4, name: "Shoes", category: "Clothing", price: 2500, image: "shoes.jpg" },
 { id: 5, name: "Coffee Mug", category: "Home", price: 300, image: "coffee_mug.jpg" }
];

function App() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>

      <h1>Product Explorer</h1>

      <div className="controls">

        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Home">Home</option>
        </select>

      </div>

      <ProductList products={filteredProducts} />

    </div>
  );
}

export default App;