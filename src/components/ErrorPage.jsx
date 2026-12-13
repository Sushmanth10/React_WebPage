import React from 'react'
// import {navigate, useNavigate} from 'react-router-dom'
import { Link, NavLink,useNavigate } from 'react-router-dom'


function ErrorPage() {
  const naviagte = useNavigate();

  return (
    <div>
      <h1>404 Error found</h1>
      <button onClick={()=>{naviagte('/services')}}>Go Back</button>
    </div>
  )
}

export default ErrorPage