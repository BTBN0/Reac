import React from "react";
const Product = ({ title, price }) => {
  return (
    <div className="product">
      <h4 style={{ margin: 0, color: '#2E7D32' }}>📦 {title}</h4>
      <p style={{ margin: 0, fontWeight: 'bold', color: '#1B5E20' }}>{price.toLocaleString()}₮</p>
    </div>
  );
};
export default Product;