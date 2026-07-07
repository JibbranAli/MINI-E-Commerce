import './App.css';

import Navbar from "./components/Navbar"
import ProductList from "./components/ProductList"

import Cart from "./components/Cart"

import Checkout from './components/Checkout';
import { use, useState } from 'react';


function App() {

  const [cart,setCart] = useState([]);
  const addToCart = (product) => {
    setCart([...cart, product]);
  };


  const removeFromCart = (index) => {
    const updateCart = [...cart];
    updateCart.splice(index, 1);
    setCart(updateCart)
  };



  const clearCart = () => {

    setCart([]);

  }

return (

          <div>

            <Navbar  cartCount={cart.length}/>

            <ProductList addToCart={addToCart}/>

            <Cart  cart={cart} removeFromCart={removeFromCart} />

            <Checkout cart={cart} clearCart={clearCart} />


          </div>

);


}

export default App;