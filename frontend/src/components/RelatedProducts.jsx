import React, { useEffect, useState } from 'react'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'
import axios from 'axios'

const RelatedProducts = ({ category, subCategory, productId }) => {

  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(false)

  


    useEffect(() => {
  async function fun() {
    const product1 = await axios.get(
      "http://localhost:4000/api/user/FetchProducts"
    );

    // setProducts(product1.data.products);
    setRelated(product1.data.products.slice(0, 5));
  }

  fun();
}, []);

  return (
    <div className="my-24">
      <div className="py-2 text-3xl text-center">
        <Title text1="RELATED" text2="PRODUCTS" />
      </div>

      {loading ? (
        <p className="text-center mt-6">Loading...</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-6">
          {related.map((item) => (
            <ProductItem
              key={item._id}
              id={item._id}
              name={item.name}
              image={item.image}
              price={item.price}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default RelatedProducts
