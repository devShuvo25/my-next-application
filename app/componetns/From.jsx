"use client"
import React, { useEffect } from 'react';
import Swal from 'sweetalert2';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

const From = ({_id,feedback}) => {
    const sessioin = useSession()
const router = useRouter()
          const handleAddFeedBack = async (e) => {
            e.preventDefault();
    
            const feedback  = e.target.feedback.value;
            console.log(feedback)
        
            const buyer = { feedback: feedback };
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
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes, post it!",
                cancelButtonText: "No, cancel!",
                reverseButtons: true,
              })
              .then(async (result) => {
                if (result.isConfirmed) {
                  try {
                    const res = await fetch(
                      `http://localhost:5000/user-feedback/${_id}`,
                      {
                        method: "POST",
                        headers: {
                          "content-Type": "application/json",
                        },
                        body: JSON.stringify({feedback}),
                      }
                    );
        
                    const data = await res.json();
                    console.log("Added to cart:", data);
                    e.reset()
                    router.refresh();
                  } catch (error) {
                    console.error("Error adding to cart:", error);
                  }
        
                  swalWithBootstrapButtons.fire({
                    title: "Post!",
                    text: "Your Post has been Published.",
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
            <div>
                        <form onSubmit={handleAddFeedBack}>
                      <div className="border-gray-400 rounded-xl p-4 space-y-3">
          <textarea
          name='feedback'
            placeholder="Write your feedback..."
            className="w-full border-[1px] border-gray-400 rounded-xl p-3 focus:outline-gray-500 focus:outline-[1px]"
          ></textarea>
          <button  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Submit
          </button>
        </div>
            </form>

        </div>
                            <div className="space-y-4">
          {feedback.map((c) => (
            <div key={c} className="border-gray-400 rounded-xl p-4 space-y-2">
              <p className="font-semibold"> {sessioin?.data?.user?.name}</p>
              <p className="text-gray-700">
                {c}
              </p>

              <div className="flex gap-2">
                <button className="px-4 py-1 border rounded-lg hover:bg-gray-100">
                  Update
                </button>
                <button className="px-4 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
</div>

    );
};

export default From;