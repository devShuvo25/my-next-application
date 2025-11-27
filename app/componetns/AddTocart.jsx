"use client"
import React from 'react';
import Swal from 'sweetalert2';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const AddTocart = ({_id}) => {
    const sessioin = useSession()
    const router = useRouter()
    const userEmail= sessioin?.data?.user?.email
  const handleAddToCart = async (_id) => {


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
            router.refresh()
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
        <div>
    <button onClick={() =>handleAddToCart(_id)} className="my-btn">
            Add to Cart
          </button>
        </div>
    );
};

export default AddTocart;