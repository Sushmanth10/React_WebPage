import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'

function NavBar({ cart = [] }) {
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
                        <span className='NavbarCart'>
                            <Link className='LinkTag' to="/services/cart">
                                <i className="fa-solid fa-cart-shopping">
                                    <sup className='NavSup'>{cart.length}</sup>
                                </i>
                            </Link>
                        </span>
                    </p>
                </div>
            </nav>
        </>
    )
}

export default NavBar
