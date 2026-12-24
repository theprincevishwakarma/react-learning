import Product from "./Product.jsx";

function ProductTab() {
  let options = ["hi-tech", "durable", "fast"];
  //   let options2 = { a: "hi-tech", b: "durable", c: "fast" };
  return (
    <>
      <Product title="phone" price="10k" features={["hi-tech", "durable"]} />
    </>
  );
}

export default ProductTab;
