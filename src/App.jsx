import NavBar from './components/NavBar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import 'bootstrap/dist/css/bootstrap.min.css'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Services from './components/Services'
import Checkout from './components/Checkout'
import Cart from './components/Cart'
import ErrorPage from './components/ErrorPage'
import DisplayProducts from './components/DisplayProducts'
import { useEffect, useState } from 'react'


function App() {
      const [cart, setCart] = useState(() => {
        return JSON.parse(localStorage.getItem("cart")) || []
    });
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart])

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css" />
      <ToastContainer position='top-right' autoClose={5000} draggable theme='light' newestOnTop={false} />
      <BrowserRouter>
        
        <Routes>
          <Route path='/' element={<><NavBar cart={cart}/><Home /></>} />
          <Route path='/home' element={<><NavBar cart={cart} /><Home /><footer><Footer /></footer></>} />
          <Route path='/about' element={<><NavBar cart={cart} /><About /><footer><Footer /></footer></>} />
          <Route path='/contact' element={<><NavBar cart={cart} /><Contact /><footer><Footer /></footer></>} />

          <Route path='/services' element={<><NavBar cart={cart} /><Services /><footer><Footer /></footer></>} >
            <Route index element={
              // <ErrorBoundary fallback={<FallBackComponent/>}>
              <DisplayProducts cart={cart} setCart={setCart} />
              // </ErrorBoundary>
            }></Route>
            <Route path=":catergoryName" element={
              // <ErrorBoundary fallback={<FallBackComponent/>}>
              <DisplayProducts cart={cart} setCart={setCart} />
              // </ErrorBoundary>
            } />
          </Route>
          <Route path='*' element={<><NavBar cart={cart} /><ErrorPage /></>} />
          <Route path='/services/cart' element={<><NavBar cart={cart} /><Cart cart={cart} setCart={setCart} /><footer><Footer /></footer></>} />
          <Route path='/services/cart/checkout' element={<><Checkout cart={cart} /></>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
