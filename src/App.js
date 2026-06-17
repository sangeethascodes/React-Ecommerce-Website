import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import Home from './components/screens/Home'
import Header from './components/screens/Header';
import CartContext from './components/screens/CartContext';
// import ClothList from './components/screens/ClothList'


export default function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <main>
          <Container>
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>

            <Routes>
              <Route path="/my-cart" element={<CartContext/>} />
            </Routes>

            {/* <Routes>
              <Route path="/signup" element={<SignupScreen />} />
            </Routes>

            <Routes>
              <Route path="/login" element={<LoginScreen />} />
            </Routes> */}
          </Container>
        </main>
      
      </BrowserRouter>





    </>

  )
}
