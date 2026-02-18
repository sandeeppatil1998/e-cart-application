import React, { useContext, useState } from 'react'
import './CartSummary.css'
import { AppContext } from '../../Context/AppContext'
import ReceiptPopup from '../ReceiptPopup/ReceiptPopup'
import toast from 'react-hot-toast'
import { createOrder } from '../../service/OrderService'

const CartSummary = ({customerName, setCustomerName, mobileNumber, setMobileNumber}) => {
  
  const {cartItems, clearCart} = useContext(AppContext)

  const[isProcessing, setIsProcessing] = useState(false);
  const[orderDetails, setOrderDetails] = useState(null);
  const[showPopup, setShowPopup] = useState(false);

  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const tax = totalAmount * 0.18;
  const grandTotal = totalAmount + tax;

  const clearAll = () =>{
    setCustomerName('');
    setMobileNumber('');
    clearCart();
  }

  const placeOrder =() =>{
    setShowPopup(true);
    clearAll();
  }

  const handlePrintReceipt = () =>{
    window.print();
  }

  const completePayment = async(paymentMode) =>{
    if(!customerName || !mobileNumber){
      toast.error("Please enter customer name and mobile number");
      return;
    }

    if(cartItems.length===0){
      toast.error("Your cart is empty");
      return;
    }

    const orderData={
      customerName,
      phoneNumber : mobileNumber,
      cartItems,
      subtotal: totalAmount,
      tax,
      grandTotal,
      paymentMethod : paymentMode.toUpperCase()
    }
    setIsProcessing(true);
    try {
      const response = await createOrder(orderData)
      const savedData = response.data;
      if(response.status === 201 && paymentMode === "cash"){
        toast.success("Cash received");
        setOrderDetails(savedData);
      }else if(response.status === 201 && paymentMode === "upi"){
          toast.error("UPI flow not implemented yet");
      }
    } catch (error) {
      console.error(error);
      toast.error("payment processing failed");
    } finally {
      setIsProcessing(false);
    }
  }


  return (
    <div className='mt-1'>
      <div className="cart-summary-details">
        <div className="d-flex justify-content-between mb-2">
          <span className="text-light">Item: </span>
          <span className="text-light">&#8377; {totalAmount.toFixed(2)}</span>
        </div>
        <div className="d-flex justify-content-between mb-2">
          <span className="text-light">GST (1%): </span>
          <span className="text-light">&#8377; {tax.toFixed(2)} </span>
        </div>
        <div className="d-flex justify-content-between mb-2">
          <span className="text-light">Grand Total: </span>
          <span className="text-light">&#8377; {grandTotal.toFixed(2)} </span>
        </div>
      </div>
      <div className="d-flex gap-3">
        <button className="btn btn-success flex-grow-1" onClick={() => completePayment("cash")} disabled={isProcessing}>
          {isProcessing ? "Processing..." : "Cash"}
        </button>
        <button className="btn btn-primary flex-grow-1" onClick={() => completePayment("upi")} disabled={isProcessing}>
          {isProcessing ? "Processing..." : "UPI"}
        </button>
      </div>
      <div className="d-flex gap-3 mt-2">
        <button className="btn btn-warning flex-grow-1" onClick={placeOrder} disabled={isProcessing || !orderDetails}>
          Place Order
        </button>
      </div>

      {
        showPopup && (
          <ReceiptPopup
            orderDetails={{...orderDetails}}
            onClose={() => setShowPopup(false)}
            onPrint={handlePrintReceipt}
            
          />
        )
      }

    </div>
  )
}

export default CartSummary