import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'
import { useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'

const PlaceOrder = () => {

  const location = useLocation()
  const { currency } = location.state || {}

  const { navigate } = useContext(ShopContext)

  const [method, setMethod] = useState('cod');
  const [userData,setUserData]=useState(localStorage.getItem("User")?JSON.parse(localStorage.getItem('User')):null)
const [cartItems,setCartItems] = useState(localStorage.getItem("cartItems")?JSON.parse(localStorage.getItem("cartItems")):null);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    mobile: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const placeOrderHandler = async () => {
setUserData(localStorage.getItem("User")?JSON.parse(localStorage.getItem('User')):null);
setCartItems(localStorage.getItem("CartItems")?JSON.parse(localStorage.getItem('CartItems')):null);

if(!cartItems){
  toast.error("No item in cart");
  return;
}
console.log(userData)
    if(!userData){
      toast.error("Please Login")
      navigate("/login")
      return;
    }

    if (method !== 'cod') {
      toast.error('Currently only Cash on Delivery is available')
      return
    }
  
    try {
      const orderData = {
        ...formData,
        paymentMethod: 'COD',
        currency: currency || 'INR',
        id:userData?._id,
        cartItems:cartItems,
      }

      const data= await fetch('http://localhost:4000/api/user/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      })
      console.log(data.status)
            if (data.status ==400) {
  throw new Error("Please fill all details");
}
  localStorage.removeItem("cartItems")
      toast.success('Order placed successfully ')
      navigate('/orders')

    } catch (error) {
      console.error(error)
      toast.error('Order place nahi ho paya ')
    }
  }

  return (
    <div className='flex flex-col justify-between gap-4 pt-5 sm:flex-row sm:pt-14 min-h-[80vh] border-t'>

      {/* LEFT SIDE */}
      <div className='flex flex-col w-full gap-4 sm:max-w-[480px]'>
        <div className='my-3 text-xl sm:text-2xl'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>

        <div className='flex gap-3'>
          <input
            className='w-full px-4 py-2 border border-gray-300 rounded'
            type="text"
            placeholder='First Name'
            name="firstName"
            onChange={handleChange}
            required
          />
          <input
            className='w-full px-4 py-2 border border-gray-300 rounded'
            type="text"
            placeholder='Last Name'
            name="lastName"
            onChange={handleChange}
            required
          />
        </div>

        <input
          className='w-full px-4 py-2 border border-gray-300 rounded'
          type="email"
          placeholder='Email Address'
          name="email"
          onChange={handleChange}
          required
        />

        <input
          className='w-full px-4 py-2 border border-gray-300 rounded'
          type="text"
          placeholder='Street'
          name="street"
          onChange={handleChange}
          required
        />

        <div className='flex gap-3'>
          <input
            className='w-full px-4 py-2 border border-gray-300 rounded'
            type="text"
            placeholder='City'
            name="city"
            onChange={handleChange}
            required
          />
          <input
            className='w-full px-4 py-2 border border-gray-300 rounded'
            type="text"
            placeholder='State'
            name="state"
            onChange={handleChange}
            required
          />
        </div>

        <div className='flex gap-3'>
          <input
            className='w-full px-4 py-2 border border-gray-300 rounded'
            type="number"
            placeholder='Zip Code'
            name="zip"
            onChange={handleChange}
            required
          />
          <input
            className='w-full px-4 py-2 border border-gray-300 rounded'
            type="text"
            placeholder='Country'
            name="country"
            onChange={handleChange}
            required
          />
        </div>

        <input
          className='w-full px-4 py-2 border border-gray-300 rounded'
          type="number"
          placeholder='Mobile'
          name="mobile"
          onChange={handleChange}
          required
        />
      </div>

      {/* RIGHT SIDE */}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal currency={currency} />
        </div>

        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHODS'} />

          <div className='flex flex-col gap-3 lg:flex-row'>
            <div
              onClick={() => setMethod('stripe')}
              className='flex items-center gap-3 p-2 px-3 border cursor-pointer'
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe' ? 'bg-green-600' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.stripe_logo} alt="Stripe" />
            </div>

            <div
              onClick={() => setMethod('razorpay')}
              className='flex items-center gap-3 p-2 px-3 border cursor-pointer'
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-600' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.razorpay_logo} alt="Razorpay" />
            </div>

            <div
              onClick={() => setMethod('cod')}
              className='flex items-center gap-3 p-2 px-3 border cursor-pointer'
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method === 'cod' ? 'bg-green-600' : ''}`}></p>
              <p className='mx-4 text-sm font-medium text-gray-500'>
                CASH ON DELIVERY
              </p>
            </div>
          </div>

          <div className='w-full mt-8 text-end'>
            <button
              onClick={placeOrderHandler}
              className='px-16 py-3 text-sm text-white bg-black active:bg-gray-800'
            >
              PLACE ORDER
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default PlaceOrder
