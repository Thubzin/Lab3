import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) {
          console.error("Failed to fetch products");
          setError("Could not load products");
          setLoading(false);
          return [];
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setError("An error occurred while fetching products!");
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchText.toLowerCase())
  );

  if (loading) {
    return (
      <>
        <p>Loading products...</p>
        <p>Please wait...</p>
      </>
    );
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="app-container">
      <h1 className="title">Product Search</h1>

      <input
        type="text"
        placeholder="Search for products by name..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="search-input"
      />

      {filteredProducts.length === 0 ? (
        <p>No results found!</p>
      ) : (
        <ul className="product-list">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
