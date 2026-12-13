import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import './Services.css'

function Services() {
    return (
        <>
            <div className='services_div'>
                <p><Link to='coffee' className='NavlinkNames'>COFFEE</Link></p>
                <p><Link to='pastries' className='NavlinkNames'>PASTRIES</Link></p>
                <p><Link to="snacks" className='NavlinkNames'>SNACKS</Link></p>
                <p><Link to="waffles" className='NavlinkNames'>WAFFLES</Link></p>
                <p><Link to="breads" className='NavlinkNames'>BREADS</Link></p>
                <p><Link to="cakes&cupcakes" className='NavlinkNames'>CAKES & CUPCAKES</Link></p>
                <p><Link to='cookies&biscuits' className='NavlinkNames'>COOKIES & BISCUITS</Link></p>
                <p><Link to="muffins&donuts" className='NavlinkNames'>MUFFINS & DONUTS</Link></p>
            </div>
            <Outlet />
        </>
    )
}

export default Services
