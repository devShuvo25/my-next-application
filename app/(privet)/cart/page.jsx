"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import NoItems from "@/app/componetns/NoItems";

const CartPage = () => {
  const [products, setProducts] = useState([]);
  const { data } = useSession();
  const email = data?.user?.email;
  const router = useRouter();

  // Fetch products for the logged-in user
  const fetchProducts = async () => {
    if (!email) return;
    try {
      const res = await fetch(
        `https://my-next-server-phi.vercel.app/my-products?email=${email}`,
        {
          cache: "no-store",
        }
      );
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [email]);

  // Handle removing a product
  const handleRemove = async (id) => {
    const confirmDelete = window.confirm("Remove this item?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(
        `https://my-next-server-phi.vercel.app/user-feedback/${id}/${email}`,
        {
          method: "DELETE",
        }
      );
      const data = res.json();
      console.log(data)

      if (!res.ok) throw new Error("Failed to delete");

      // Update local state immediately
      setProducts((prev) => prev.filter((p) => p._id !== id));

      // Dispatch event so Navbar updates instantly
      window.dispatchEvent(new Event("cart-changed"));
    } catch (err) {
      console.error(err);
      alert("Failed to remove product");
    }
  };

  const handleBuyNow = (item) => {
    alert(`Buying: ${item.title}`);
  };

  return (
    <div className="mx-auto p-4 max-w-7xl">
      <h1 className="text-3xl font-bold mb-6 text-center md:text-left">
        My Cart
      </h1>

      {products.length === 0 ? (
        <NoItems />
      ) : (
        <div className="space-y-4">
          {products.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-xl p-4 shadow-sm flex flex-col md:flex-row md:items-center gap-4"
            >
              {/* Image & Details */}
              <div className="flex items-center gap-4 flex-1">
                <Image
                  src={item.image}
                  width={100}
                  height={100}
                  className="rounded-lg object-cover w-24 h-24"
                  alt={item.title}
                />
                <div>
                  <h2 className="text-xl font-semibold">{item.title}</h2>
                  <p className="text-gray-600 text-sm">{item.category}</p>
                  <p className="font-bold text-primary mt-1">${item.price}</p>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col md:flex-row md:justify-end gap-3 w-full md:w-auto">
                <button
                  onClick={() => handleBuyNow(item)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg w-full md:w-auto"
                >
                  Checkout Now
                </button>

                <button
                  onClick={() => handleRemove(item._id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg w-full md:w-auto"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Cart Summary */}
      {products.length > 0 && (
        <div className="mt-10 bg-white shadow-md p-6 rounded-xl">
          <h2 className="text-xl font-bold">Order Summary</h2>

          <div className="mt-4 space-y-2 text-lg">
            <p>
              Total Items: <strong>{products.length}</strong>
            </p>
            <p>
              Total Price:{" "}
              <strong className="text-primary">
                ${products.reduce((sum, p) => sum + p.price, 0).toFixed(2)}
              </strong>
            </p>
          </div>

          <button className="mt-5 px-6 py-3 bg-green-600 text-white rounded-lg text-lg w-full">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
