import NavBar from './components/NavBar'
import { BrowserRouter } from 'react-router-dom'
import Footer from './components/Footer'
import 'bootstrap/dist/css/bootstrap.min.css'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function App() {

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css" />
      <ToastContainer position='top-right' autoClose={5000} draggable theme='dark' newestOnTop={false} />
      <BrowserRouter>
        <NavBar />
      </BrowserRouter>
    </>
  )
}

export default App
