import { useParams, useSearchParams, Link } from 'react-router-dom'
import bakeryProducts from './Data/Data.js'
import './DisplayProducts.css'
import NotAvailable from './images/NotAvailable.png';

function DisplayProducts() {

  const [searchParams] = useSearchParams();
  const searchValue = searchParams.get('search')

  const { catergoryName } = useParams();
  let data
  if (catergoryName == "coffee") {
    data = bakeryProducts.COFFEE
  }
  else if (catergoryName == "pastries") {
    data = bakeryProducts.PASTRIES
  }
  else if (catergoryName == "snacks") {
    data = bakeryProducts.SNACKS
  }
  else if (catergoryName == "waffles") {
    data = bakeryProducts.WAFFLES
  }
  else if (catergoryName == "breads") {
    data = bakeryProducts.BREADS
  }
  else if (catergoryName == "cakes&cupcakes") {
    data = bakeryProducts.CAKESCUPCAKES
  }
  else if (catergoryName == "cookies&biscuits") {
    data = bakeryProducts.COOKIESBISCUITS
  }
  else if (catergoryName == "muffins&donuts") {
    data = bakeryProducts.MUFFINSDONUTS
  }
  else {
    data = [...bakeryProducts.COFFEE, ...bakeryProducts.PASTRIES, ...bakeryProducts.SNACKS, ...bakeryProducts.WAFFLES, ...bakeryProducts.BREADS, ...bakeryProducts.CAKESCUPCAKES, ...bakeryProducts.COOKIESBISCUITS, ...bakeryProducts.MUFFINSDONUTS]
  }

  if (searchValue) {
    const searchTerm = searchValue.trim().toLowerCase()
    data = data.filter((item) =>
      item.name.toLowerCase().includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm)
    )
  }

  if (data.length == 0) {
    return (
      <>
        <div className='NotAvailableTag'>
          <p>Oops! This product isn't available right now</p>
          <img src={NotAvailable} alt="Not Available Img" />
          <button><Link className='ReturnLinkTag' to='/services'>Continue Shopping</Link></button>
        </div>
      </>
    )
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
