import Navbar from "./components/others/navbar";
import  Cart  from "./pages/cart";
// import Cart from "./pages/cart";
import Home from "./pages/home";
import { Routes, Route } from 'react-router-dom';

function App() {


  return (
    <>
      <Navbar />
       <Routes>
        <Route path="/" element={<Home />} />
       <Route path="/cart" element={<Cart />} />
       
      </Routes>


    </>
  );
}

export default App;
