import { useNavigate } from 'react-router-dom'
import error from './images/OopsTryAgain.png'
import './ErrorPage.css'



function ErrorPage() {
  const navigate = useNavigate();

  return (
    <>
      <div className="errorPage">
        <img src={error} alt="" />
        <button onClick={() => navigate('/services')}>Go Back</button>
        <p>404 Error found</p>
      </div>
    </>
  )
}

export default ErrorPage