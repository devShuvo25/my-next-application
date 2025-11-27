"use client"; // Important for client-side component

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useSession } from "next-auth/react";
import Swal from "sweetalert2";

const ProductsCard = ({ product }) => {
  const { _id, title, category, image } = product;

  const { data: session } = useSession();
  const userEmail = session?.user?.email;
  console.log(userEmail);
  const handleAddToCart = async (_id) => {
    if (!userEmail) {
      alert("Please log in to add to cart");
      return;
    }

    const buyer = { buyer: userEmail };
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success",
        cancelButton: "btn btn-danger",
      },
      buttonsStyling: false,
    });
    swalWithBootstrapButtons
      .fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
        reverseButtons: true,
      })
      .then(async (result) => {
        if (result.isConfirmed) {
          try {
            const res = await fetch(
              `https://server-shuvomallik999-5115-shuvo-malliks-projects.vercel.app/user/${_id}`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(buyer),
              }
            );

            const data = await res.json();
            // after adding or deleting a product
            window.dispatchEvent(new Event("cart-changed"));

            console.log("Added to cart:", data);
          } catch (error) {
            console.error("Error adding to cart:", error);
          }

          swalWithBootstrapButtons.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success",
          });
        } else if (
          /* Read more about handling dismissals below */
          result.dismiss === Swal.DismissReason.cancel
        ) {
          swalWithBootstrapButtons.fire({
            title: "Cancelled",
            text: "Your imaginary file is safe :)",
            icon: "error",
          });
        }
      });
  };

  return (
    <div className="bg-white p-3 flex flex-col justify-between shadow-sm rounded-md">
      <div className="relative w-full h-[300px]">
        <Image src={image} fill alt={title} className="rounded-md" />
        <div className="flex flex-col items-center gap-5 justify-center text-white">
          <h1 className="text-xl text-white font-bold ms-10 text-left">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h4 className="text-xl font-bold mt-2">{title || ""}</h4>
        <div className="flex items-center justify-between">
          <span>{category}</span>
          <div className="badge badge-outline badge-error">hfh</div>
        </div>

        <div className="flex justify-between items-center gap-1">
          <Link href={`/products/${_id}`} className="btn btn-outline">
            View Details
          </Link>
          <button onClick={() => handleAddToCart(_id)} className="btn my-btn">
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductsCard;
