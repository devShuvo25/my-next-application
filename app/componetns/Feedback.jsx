"use client"
import React from 'react';

const Feedback = () => {
    return (
        <div>
                    <div className="space-y-4">
          {[1, 2].map((c) => (
            <div key={c} className="border-gray-400 rounded-xl p-4 space-y-2">
              <p className="font-semibold">User {c}</p>
              <p className="text-gray-700">
                This product is amazing! Highly recommend it.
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

export default Feedback;