import Product from "./Product.jsx";

function ProductTab() {
  let options = ["hi-tech", "durable", "fast"];
  return (
    <>
      <Product title="phone" price="10k" features={options} />
    </>
  );
}

export default ProductTab;
