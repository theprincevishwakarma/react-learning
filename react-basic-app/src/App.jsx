import "./App.css";
import ProductTab from "./ProductTab.jsx";
import Title from "./Title.jsx";
import Product from "./Product.jsx";
import MsgBox from "./MsgBox.jsx";

function App() {
  return (
    <>
      <ProductTab />
      <MsgBox userName="Prince" textColor="blue" />
    </>
  );
}

export default App;
