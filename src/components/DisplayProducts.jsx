import { useParams } from 'react-router-dom'
import bakeryProducts from './Data/Data.js'
import './DisplayProducts.css'

function DisplayProducts() {
  const { catergoryName } = useParams();
  let data
  if (catergoryName == "PASTRIES") {
    data = bakeryProducts.PASTRIES
  }
  else if (catergoryName == "SNACKS") {
    data = bakeryProducts.SNACKS
  }
  else if (catergoryName == "WAFFLES") {
    data = bakeryProducts.WAFFLES
  }
  else if (catergoryName == "BREADS") {
    data = bakeryProducts.BREADS
  }
  else if (catergoryName == "CAKESCUPCAKES") {
    data = bakeryProducts.CAKESCUPCAKES
  }
  else if (catergoryName == "COOKIESBISCUITS") {
    data = bakeryProducts.COOKIESBISCUITS
  }
  else if (catergoryName == "MUFFINSDONUTS") {
    data = bakeryProducts.MUFFINSDONUTS
  }
  else {
    data = [...bakeryProducts.PASTRIES, ...bakeryProducts.SNACKS, ...bakeryProducts.WAFFLES, ...bakeryProducts.BREADS, ...bakeryProducts.CAKESCUPCAKES, ...bakeryProducts.COOKIESBISCUITS, ...bakeryProducts.MUFFINSDONUTS]
  }

  return (
  <div className="product-grid">
    {data.map((item) => (
      <div className='Cards' key={item.id}>
        <img
          src={typeof item.image === 'string' ? item.image : Object.values(item.image)[0]}
          alt={item.name}
        />
        <h3>{item.name}</h3>
        <p>{item.category}</p>
        <p>₹{item.price}</p>
        <p>{item.description}</p>
        <button>Add to Cart</button>
      </div> 
    ))}
  </div>
)
}

export default DisplayProducts
