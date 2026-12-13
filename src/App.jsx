import React from 'react'
import NavBar from './components/NavBar'
import {BrowserRouter} from 'react-router-dom'
import Footer from './components/Footer'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  return (
    <>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css" />
      <BrowserRouter>
        <NavBar />
      </BrowserRouter>
    </>
  )
}

export default App
