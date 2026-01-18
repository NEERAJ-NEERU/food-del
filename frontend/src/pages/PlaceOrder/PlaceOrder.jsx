import React, { useContext, useState } from 'react';
import './PlaceOrder.css';
import { StoreContext } from '../../context/StoreContext';
import { orderApi } from '../../api/apiClient';

const PlaceOrder = () => {
   
    const { getTotalCartAmount, cartItems, food_list, userId, token } = useContext(StoreContext);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zipcode: "",
        country: "",
        phone: ""
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setFormData(data => ({...data, [name]: value}));
    }

    const placeOrder = async (e) => {
        e.preventDefault();
        setError("");
        
        if (!userId || !token) {
            setError("Please login to place an order");
            return;
        }

        if (getTotalCartAmount() === 0) {
            setError("Your cart is empty");
            return;
        }

        // Build order items from cart
        const items = [];
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = food_list.find(product => product.id === parseInt(item));
                if (itemInfo) {
                    items.push({
                        foodId: parseInt(item),
                        quantity: cartItems[item],
                        price: itemInfo.price
                    });
                }
            }
        }

        const orderData = {
            userId: parseInt(userId),
            totalAmount: getTotalCartAmount() + 2, // Add delivery fee
            deliveryAddress: `${formData.street}, ${formData.city}, ${formData.state} ${formData.zipcode}, ${formData.country}`,
            paymentMethod: "cod", // Default to Cash on Delivery
            items: items
        };

        setLoading(true);
        try {
            const response = await orderApi.placeOrder(orderData);
            if (response.data.success) {
                alert("Order placed successfully! Order ID: " + response.data.orderId);
                // Reset form
                setFormData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    street: "",
                    city: "",
                    state: "",
                    zipcode: "",
                    country: "",
                    phone: ""
                });
                // Redirect to orders page or home
                window.location.href = "/";
            }
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Failed to place order");
        } finally {
            setLoading(false);
        }
    }

  return (
     <form className='place-order' onSubmit={placeOrder}>
        <div className="place-order-left">
           <p className='title'>Delivery Information</p>
           {error && <p style={{color: 'red', marginBottom: '10px'}}>{error}</p>}
           <div className="multi-fields">
             <input type='text' name='firstName' value={formData.firstName} onChange={onChangeHandler} placeholder='First Name' required/>
             <input type="text" name='lastName' value={formData.lastName} onChange={onChangeHandler} placeholder='Last Name' required/>
           </div>
           <input type="email" name='email' value={formData.email} onChange={onChangeHandler} placeholder='Email Address' required/>
           <input type="text" name='street' value={formData.street} onChange={onChangeHandler} placeholder='Street' required/>
           <div className="multi-fields">
             <input type='text' name='city' value={formData.city} onChange={onChangeHandler} placeholder='City' required/>
             <input type="text" name='state' value={formData.state} onChange={onChangeHandler} placeholder='State' required/>
           </div>
           <div className="multi-fields">
             <input type='text' name='zipcode' value={formData.zipcode} onChange={onChangeHandler} placeholder='Zip code' required/>
             <input type="text" name='country' value={formData.country} onChange={onChangeHandler} placeholder='Country' required/>
           </div>
           <input type="text" name='phone' value={formData.phone} onChange={onChangeHandler} placeholder='Phone' required/>
        </div>

        <div className="place-order-right">
          <div className="cart-total">
          <h2>Cart Totals </h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount()===0?0:2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
               <b>Total</b>
               <b>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b>
            </div>
          </div>
           <button type='submit' disabled={loading}>{loading ? "Processing..." : "PROCEED TO PAYMENT"}</button>
       </div>
      </div>
     </form>
  );
}

export default PlaceOrder;
