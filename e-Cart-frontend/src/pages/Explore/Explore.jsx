import React, { useContext , useState } from 'react'
import './Explore.css'
import { AppContext } from '../../Context/AppContext'
import DisplayCategories from '../../components/DisplayCategory/DisplayCategory'
import DisplayItems from '../../components/DisplayItems/DisplayItems'
import CustomerForm from '../../components/CustomerForm/CustomerForm'
import CartItems from '../../components/CartItems/CartItems'
import CartSummary from '../../components/CartSummary/CartSummary'

const Exploer = () => {

  const{categories} = useContext(AppContext)
  const[selectedCategory , setSelectedCategory] = useState("");
  const[customerName, setCustomerName] = useState('');
  const[mobileNumber, setMobileNumber] = useState('');

  return (
    <div className='explore-container text-light'>
      <div className="left-column">
        <div className="first-row" style={{ overflowY: 'auto' }}>
          <DisplayCategories 
            categories={categories} 
            setSelectedCategory={setSelectedCategory}
            selectedCategory={selectedCategory}
          />
        </div>
        <hr className='horizontal-line' />
        <div className="second-row" style={{ overflowY: 'auto' }}>
          <DisplayItems selectedCategory={selectedCategory}/>
        </div>
      </div>
      <div className="right-column">
        <div className="customer-form-container" style={{ height: '15%' }}>
          <CustomerForm 
            customerName={customerName} 
            setCustomerName={setCustomerName} 
            mobileNumber={mobileNumber} 
            setMobileNumber={setMobileNumber}
          />
        </div>
        <hr className='my-1 text-light'/>
        <div className="cart-items-container" style={{height:'54%', overflowY: 'auto'}}>
          <CartItems />
        </div>
        <div className="cart-summary-container" style={{height:'31%'}}>
          <CartSummary 
            customerName={customerName} 
            setCustomerName={setCustomerName} 
            mobileNumber={mobileNumber} 
            setMobileNumber={setMobileNumber}
          />
        </div>
      </div>
    </div>
  )
}

export default Exploer