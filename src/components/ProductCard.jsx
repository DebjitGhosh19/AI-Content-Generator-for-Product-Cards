import "./ProductCard.css";

const ProductCard = ({ title, description, tags }) => {
  return (
    <div className="product-card">
      <h3 className="product-title">{title}</h3>

      <p className="product-description">{description}</p>

      <div className="product-tags">
        {tags.map((tag, index) => (
          <span className="tag" key={index}>
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProductCard;
