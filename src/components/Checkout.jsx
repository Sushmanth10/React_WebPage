import './Checkout.css';
import { Link } from 'react-router-dom';
import Sea from './images/seaBeachBackground.jpg'



export default function Checkout({ cart }) {
    const itemCount = cart.reduce(
        (sum, item) => sum + (item.quantity ?? 1), 0
    );
    const totalAmount = cart.reduce(
        (sum, item) => sum + Number(item.price) * (item.quantity ?? 1), 0
    );
    return (
        <>
            <div className="LogoHeading_div">
                <div className="LogoHeading_logo">
                    <img className="SeaBackgroundImg" src={Sea} alt="" />
                    <span>SHORE & SOUL</span>
                </div>

                <Link className="LinkTag" to="/services/cart">
                    <i className="fa-solid fa-bag-shopping"></i>
                </Link>
            </div>
            <div className="checkout-container">
                <div className="checkout-form-section">
                    <form>
                        <h4>Contact</h4>
                        <div className="form-group">
                            <input className='formGroup_emailInput' type="email" placeholder="Email or Mobile phone number" /><br />
                            <p>
                                &nbsp;<input type="checkbox" />&nbsp;&nbsp;&nbsp;&nbsp;Email me with news and offers
                            </p>
                        </div>
                        <h4>Delivery</h4>
                        <div className="form-group">
                            <label htmlFor="">Country/Region</label>
                            <select className='formGroup_emailInput' >
                                <option value="">INDIA</option>
                            </select>
                            <span className='input_SPan'>
                                <input className='inputName_input' type="" placeholder='First Name' />
                                <input className='inputName_input' type="text" placeholder='Last Name' />
                            </span>
                            <input className='formGroup_emailInput' type="email" placeholder="Address" /><br /><br />
                            <input className='formGroup_emailInput' type="email" placeholder="Apartment, suite, etc. (optional)" />
                            <span className='input_SPan'>
                                <input className='inputName_pincode' type="" placeholder="City" />
                                <select className="formGroup_emailInput1" name="state" defaultValue="">
                                    <option value="">Select State</option>
                                    <optgroup label="States">
                                        <option value="Andhra Pradesh">Andhra Pradesh</option>
                                        <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                                        <option value="Assam">Assam</option>
                                        <option value="Bihar">Bihar</option>
                                        <option value="Chhattisgarh">Chhattisgarh</option>
                                        <option value="Goa">Goa</option>
                                        <option value="Gujarat">Gujarat</option>
                                        <option value="Haryana">Haryana</option>
                                        <option value="Himachal Pradesh">Himachal Pradesh</option>
                                        <option value="Jharkhand">Jharkhand</option>
                                        <option value="Karnataka">Karnataka</option>
                                        <option value="Kerala">Kerala</option>
                                        <option value="Madhya Pradesh">Madhya Pradesh</option>
                                        <option value="Maharashtra">Maharashtra</option>
                                        <option value="Manipur">Manipur</option>
                                        <option value="Meghalaya">Meghalaya</option>
                                        <option value="Mizoram">Mizoram</option>
                                        <option value="Nagaland">Nagaland</option>
                                        <option value="Odisha">Odisha</option>
                                        <option value="Punjab">Punjab</option>
                                        <option value="Rajasthan">Rajasthan</option>
                                        <option value="Sikkim">Sikkim</option>
                                        <option value="Tamil Nadu">Tamil Nadu</option>
                                        <option value="Telangana">Telangana</option>
                                        <option value="Tripura">Tripura</option>
                                        <option value="Uttar Pradesh">Uttar Pradesh</option>
                                        <option value="Uttarakhand">Uttarakhand</option>
                                        <option value="West Bengal">West Bengal</option>
                                    </optgroup>
                                </select>
                                <input className='inputName_pincode' type="text" placeholder='Pincode' />
                            </span>
                            <input className='formGroup_emailInput' type="email" placeholder="Phone" />
                        </div><br />
                        <h4>Payment</h4>
                        <p>All transactions are secure and encrypted.</p>
                        <div>
                            <input type="radio" />&nbsp;&nbsp;&nbsp;Amazon Pay <br />
                            <input type="radio" />&nbsp;&nbsp;&nbsp;COD
                        </div><br />
                        <div className='Proceed_btn'>
                            <button>Proceed</button>
                        </div>
                    </form>
                </div>

                {/* Right Side: Sticks until the container ends or scrolls internally if too tall */}
                <aside className="order-summary-section">
                    <div className="summary-card">
                        <h3>Order Summary ({itemCount} {itemCount === 1 ? 'item' : 'items'})</h3>
                        <div className="items-list">
                            {cart.length === 0 ? (
                                <p>Your cart is empty.</p>
                            ) : (
                                cart.map((item) => {
                                    const quantity = item.quantity ?? 1;
                                    const lineTotal = Number(item.price) * quantity;

                                    return (
                                        <p key={item.id}>
                                            {item.name} x {quantity} - ₹{lineTotal}
                                        </p>
                                    );
                                })
                            )}
                        </div>
                        <hr />
                        <div className="total">
                            <strong>Total: ₹{totalAmount}</strong>
                        </div>

                    </div>
                </aside>
            </div>
        </>
    );
}