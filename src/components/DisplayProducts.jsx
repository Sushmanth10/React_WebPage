import { useParams, useSearchParams, Link } from 'react-router-dom'
import bakeryProducts from './Data/Data.js'
import './DisplayProducts.css'
import NotAvailable from './images/NotAvailable.png';
import { toast } from 'react-toastify';

function DisplayProducts({cart, setCart}) {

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
      // This returns the only specific searched product
      item.name.toLowerCase().includes(searchTerm) ||
      // This returns the all products related to coffee or anything
      item.category.toLowerCase().includes(searchTerm)
    )
  }

  function cartItem(i) {
    // It is Filtering the data with id
    let obj = data.find((n) => n.id == (Number)(i));
    // To check the data in cart was already added or not
    let exist = cart.some((o) => o.id == obj.id);
    if (exist) {
      toast.info("This Product is already added!")
    }
    else {
      toast.success("Product was added Successfully")
      setCart([...cart, { ...obj, quantity: 1 }]);
    }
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
          <p className='productGridPrice'>₹{item.price}</p>
          <p>{item.description}</p>
          <button onClick={() => {
            cartItem(item.id);
            // toast.success("Added to cart!");
            }}>Add to Cart</button>
        </div>
      ))}
    </div>
  )
}

export default DisplayProducts
