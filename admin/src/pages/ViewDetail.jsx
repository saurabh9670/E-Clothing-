import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {useParams} from "react-router-dom"

const ViewDetail = () => {
  const navigate = useNavigate();
  const {id}=useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPurchasedProducts = async () => {
      try {
        

        const res = await fetch(
          `http://localhost:4000/api/user/purchased-products/${id}`
        );
        const data = await res.json();
      console.log(data)
        if (data.success) {
          setProducts(data.products);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPurchasedProducts();
  }, [navigate]);

  if (loading) {
    return <p className="pt-16 text-center">Loading...</p>;
  }

  return (
    <div className="pt-16 px-6">
      <h2 className="text-2xl font-semibold mb-6">
        Purchased Products
      </h2>

      {products.length === 0 && (
        <p className="text-center text-gray-500">
          No products purchased yet
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="border rounded-md p-4 shadow-sm"
          >
            <img
              src={product.image?.[0]}
              alt={product.name}
              className="w-full h-40 object-cover mb-3"
            />

            <h3 className="font-medium text-lg">
              {product.name}
            </h3>

            <p className="text-sm text-gray-500">
              {product.description}
            </p>

            <div className="mt-2 text-sm">
              <p>
                <b>Category:</b> {product.category} / {product.subCategory}
              </p>
              <p>
                <b>Sizes:</b> {product.sizes?.join(", ")}
              </p>
            </div>

            <div className="mt-2 flex justify-between items-center">
              <p className="font-semibold">
                ₹ {product.price}
              </p>

              {product.bestSeller && (
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                  Best Seller
                </span>
              )}
            </div>

            <p className="mt-2 text-xs text-gray-400">
              Purchased on:{" "}
              {new Date(product.date).toDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewDetail;
