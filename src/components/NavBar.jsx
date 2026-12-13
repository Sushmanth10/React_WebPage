import React from 'react'
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import './Navbar.css'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import Services from './Services'
import ErrorPage from './ErrorPage'
import Footer from './Footer'
import Cart from './Cart'
import DisplayProducts from './DisplayProducts'

function NavBar() {
    const navigate = useNavigate();
    function inputText() {
        const inputData = document.getElementById("search").value
        navigate(`/services?search=${inputData}`)
    }
    return (
        <>
            <nav>
                <div className='parent_div'>
                    <p className='pTag'><Link className='LinkTag' to="/home">Home</Link></p>
                    <p><Link className='LinkTag' to="/about">About</Link></p>
                    <p><Link className='LinkTag' to="/contact">Contact</Link></p>
                    <p><Link className='LinkTag' to="/services">Services</Link></p>
                    <p className='innerChild'>
                        <span>
                            <input type="text" id='search' />&nbsp;&nbsp;
                            <button onClick={inputText}>Search</button>
                        </span>
                        <span><Link className='LinkTag' to="/cart"><i className="fa-solid fa-cart-shopping"></i></Link></span>
                    </p>
                </div>
            </nav>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/home' element={<><Home /><footer><Footer /></footer></>} />
                <Route path='/about' element={<><About /><footer><Footer /></footer></>} />
                <Route path='/contact' element={<><Contact /><footer><Footer /></footer></>} />

                <Route path='/services' element={<><Services /><footer><Footer /></footer></>} >
                    <Route index element={<DisplayProducts />}></Route>
                    <Route path=":catergoryName" element={<DisplayProducts />} />
                </Route>
                <Route path='*' element={<ErrorPage />} />
                <Route path='/cart' element={<><Cart /><footer><Footer /></footer></>} />
            </Routes>
        </>
    )
}

export default NavBar
