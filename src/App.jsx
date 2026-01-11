import React, { useState } from "react";
import ProductInputForm from "./components/ProductForm";
import "./App.css";
import ProductCard from "./components/ProductCard";
import { generateProductContent } from "./services/aiService";
const App = () => {
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async ({ productName, category }) => {
    setLoading(true);
    setError("");
    try {
      const data = await generateProductContent(productName, category);
      setProductData(data);
    } catch (err) {
      console.error("REAL ERROR:", err.message);
      setError(err.message || "Unable to generate product content.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="app">
      <ProductInputForm onGenerate={handleGenerate} />

      {loading && (
        <p
          style={{
            
            textAlign: "center",
            marginTop: "20px",
            fontSize: "18px",
            fontWeight: "600",
            color: "white",
            animation: "pulse 1.5s infinite",
          }}
        >
           Generating content...
        </p>
      )}

      {error && (
        <p
          style={{
            color: "#fff",
            marginTop: "16px",
            padding: "16px",
            backgroundColor: "#d32f2f",
            borderRadius: "8px",
            textAlign: "center",
            fontWeight: "600",
            boxShadow: "0 2px 8px rgba(211, 47, 47, 0.3)",
          }}
        >
          ❌ {error}
        </p>
      )}

      {productData && (
        <div style={{ marginTop: "24px", animation: "fadeIn 0.5s ease-in" }}>
          <ProductCard
            title={productData.title}
            description={productData.description}
            tags={productData.tags}
          />
        </div>
      )}
    </div>
  );
};

export default App;
