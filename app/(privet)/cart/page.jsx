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

  useEffect(() => {
    fetch(
      `https://server-shuvomallik999-5115-shuvo-malliks-projects.vercel.app/my-products?email=${email}`,
      {
        cache: "no-store",
      }
    )
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, [email]);

  const handleRemove = async (id) => {
    const confirmDelete = window.confirm("Remove this item?");
    if (!confirmDelete) return;

    await fetch(
      `https://server-shuvomallik999-5115-shuvo-malliks-projects.vercel.app/user-feedback/${id}/${email}`,
      {
        method: "DELETE",
      }
    );

    setProducts(products.filter((p) => p._id !== id));
    router.refresh();
    window.dispatchEvent(new Event("cart-changed"));
  };

  const handleBuyNow = (item) => {
    alert(`Buying: ${item.title}`);
  };

  return (
    <div className="mx-auto  p-4 max-w-7xl">
      <h1 className="text-3xl font-bold mb-6 text-center md:text-left">
        My Cart
      </h1>

      {products.length === 0 ? (
        <NoItems />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-xl p-4 flex flex-col md:flex-row items-center md:items-start justify-between shadow-sm"
            >
              <div className="flex items-center gap-4 w-full md:w-auto">
                <Image
                  src={item.image}
                  width={90}
                  height={90}
                  className="rounded-lg object-cover w-full max-w-[90px] h-auto"
                  alt={item.title}
                />
                <div className="mt-2 md:mt-0">
                  <h2 className="text-xl font-semibold">{item.title}</h2>
                  <p className="text-gray-600 text-sm">{item.category}</p>
                  <p className="font-bold text-primary mt-1">${item.price}</p>
                </div>
              </div>

              <div className="w-full flex justify-between gap-2 mt-4 md:mt-0">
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
        <div className="mt-8 border-t pt-4">
          <h2 className="text-xl font-bold">Order Summary</h2>
          <p className="text-lg mt-2">
            Total Items: <strong>{products.length}</strong>
          </p>
          <p className="text-lg mt-1">
            Total Price:{" "}
            <strong className="text-primary">
              ${products.reduce((sum, p) => sum + p.price, 0).toFixed(2)}
            </strong>
          </p>
          <button className="mt-4 px-6 py-3 bg-green-600 text-white rounded-lg text-lg w-full md:w-auto">
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
