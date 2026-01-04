import React, { useEffect, useState, useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Orders = () => {
  const navigate = useNavigate()

  const { currency } = useContext(ShopContext)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [userData, setUserData] = useState(
    localStorage.getItem("User")
      ? JSON.parse(localStorage.getItem("User"))
      : null
  )

  // FETCH ORDERS FROM BACKEND
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const user = localStorage.getItem("User")
          ? JSON.parse(localStorage.getItem("User"))
          : null

        setUserData(user)

        if (!user) {
          toast.error("Please Login")
          navigate('/login')
          return
        }

        const res = await fetch(
          'http://localhost:4000/api/user/myOrders/' + user._id
        )
        const data = await res.json()

        if (data.success) {
          setOrders(data.data)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [navigate])

  if (loading) {
    return <p className="pt-16 text-center">Loading orders...</p>
  }

  return (
    <div className='pt-16 border-t'>
      <div className='text-2xl'>
        <Title text1={'YOUR'} text2={'ORDERS'} />
      </div>

      <div>
        {orders?.length === 0 && (
          <p className="mt-8 text-center text-gray-500">
            No orders found
          </p>
        )}

        {orders.map((order, index) => (
          <div
            key={order._id}
            className='flex flex-col gap-4 py-4 text-gray-700 border-t border-b md:flex-row md:items-center md:justify-between'
          >
            {/* LEFT */}
            <div className='flex items-start gap-6 text-sm'>

              {/* ✅ PRODUCT IMAGE (ONLY ONE) */}
              <img
                className='w-16 sm:w-20'
                src={order.image?.[0]}
                alt="Product"
              />

              <div>
                <p className='font-medium sm:text-base'>
                  Order #{index + 1}
                </p>

                <div className='mt-2 text-base text-gray-700'>
                  <p>
                    Payment:&nbsp;
                    <span className='font-medium'>
                      {order.paymentMethod||"Cash On Delivary"}
                    </span>
                  </p>

                  <p>
                    Status:&nbsp;
                    <span className='text-green-600'>
                      {order.status||"Pending"}
                    </span>
                  </p>
                </div>

                <p className='mt-2'>
                  Date:&nbsp;
                  <span className='text-gray-400'>
                    {new Date(order.date || order.createdAt).toDateString()}
                  </span>
                </p>

                <p className='mt-1'>
                  Amount:&nbsp;
                  <span className='font-medium'>
                    {currency}&nbsp;{order.price}
                  </span>
                </p>
              </div>
            </div>

            {/* RIGHT */}
            <div className='flex justify-between md:w-1/2'>
              <div className='flex items-center gap-2'>
                <p className='h-2 bg-green-500 rounded-full min-w-2'></p>
                <p className='text-sm md:text-base'>
                  {order.status === 'Pending'
                    ? 'Order Placed'
                    : order.status}
                </p>
              </div>

              <button className='px-4 py-2 text-sm font-medium border rounded-sm'>
                TRACK ORDER
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders
