import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';
import axios from "axios";

const Cart = () => {
  const { navigate } = useContext(ShopContext);

  const [cartData, setCartData] = useState([]);
  const [cartItems, setCartItems] = useState(
    localStorage.getItem("cartItems")
      ? JSON.parse(localStorage.getItem("cartItems"))
      : []
  );
  const [currency, setCurrency] = useState(0);

  useEffect(() => {
    async function fetchCart() {
      const data = await axios.post(
        "http://localhost:4000/api/user/fetchCartData",
        { cartItems }
      );

      const result = data.data.result;
      setCartData(result);

      let total = 0;
      for (let item of result) {
        total += Number(item.price);
      }
      setCurrency(total);
    }
    fetchCart();
  }, [cartItems]);

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter(
      (item) => item.itemId !== id
    );
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  };

  const isCartEmpty = cartData.length === 0;

  return (
    <div className='border-t pt-14'>
      <div className='mb-3 text-2xl'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      <div>
        {cartData.map((item, index) => (
          <div
            key={index}
            className='grid py-4 text-gray-700 border-t border-b grid-cols-[4fr_0.5fr] sm:grid-cols-[4fr_0.5fr] items-center gap-4'
          >
            {/* LEFT */}
            <div className='flex items-start gap-6'>
              <img
                className='w-16 sm:w-20'
                src={item.image[0]}
                alt="Product"
              />
              <div>
                <p className='text-sm font-medium sm:text-lg'>
                  {item.name}
                </p>
                <div className='flex items-center gap-5 mt-2'>
                  <p>
                    ${item.price.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                  <p className='px-2 border sm:px-3 sm:py-1 bg-slate-50'>
                    {item.sizes?.[0]}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end mr-[30px]">
              <img
                onClick={() => removeFromCart(item._id)}
                className='w-4 cursor-pointer sm:w-5'
                src={assets.bin_icon}
                alt="Remove"
              />
            </div>
          </div>
        ))}
      </div>

      <div className='flex justify-end my-20'>
        <div className='w-full sm:w-[450px]'>
          <CartTotal currency={currency} />

          <div className='w-full text-end'>
            <button
              onClick={() =>
                navigate('/place-order', { state: { currency } })
              }
              className={`px-8 py-3 my-8 text-sm text-white bg-black active:bg-gray-700 ${
                isCartEmpty ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              disabled={isCartEmpty}
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
