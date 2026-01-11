import { useState } from "react";
import "./ProductForm.css";
const ProductInputForm = ({ onGenerate }) => {
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!productName || !category) {
      alert("Please fill all fields");
      return;
    }

    onGenerate({
      productName,
      category,
    });

    setProductName("");
    setCategory("");
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>AI Product Content Generator</h2>

      <input
        type="text"
        placeholder="Product Name"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Product Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button type="submit">Generate Content</button>
    </form>
  );
};

export default ProductInputForm;
