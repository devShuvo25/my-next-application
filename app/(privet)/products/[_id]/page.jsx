import AddTocart from "@/app/componetns/AddTocart";
import From from "@/app/componetns/From";
import Image from "next/image";

export default async function ProductDetails({ params }) {
  const { _id } = await params;
  const res = await fetch(
    `https://server-shuvomallik999-5115-shuvo-malliks-projects.vercel.app/current-product/${_id}`,
    {
      cache: "no-store",
    }
  );
  const product = await res.json();
  const {
    title,
    image,
    description,
    category,
    ratings,
    rivew,
    price,
    feedback,
  } = product;

  return (
    <div className="mx-auto p-4  my-5 sm:p-6 lg:p-10 space-y-10 max-w-7xl">
      {/* Product Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Product Image */}
        <div className="w-full flex justify-center">
          <div className="relative w-full sm:w-[400px] md:w-full h-[300px] sm:h-[400px] md:h-[500px]">
            <Image
              src={image}
              alt={title}
              fill
              className="object-contain rounded-xl shadow-md"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-4 flex flex-col justify-start">
          <h1 className="text-2xl sm:text-3xl font-bold">{title}</h1>

          {/* Ratings */}
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="text-yellow-400 text-lg sm:text-xl">
                ★
              </span>
            ))}
            <span className="text-sm text-gray-600">({rivew})</span>
          </div>

          {/* Price */}
          <p className="text-xl sm:text-2xl font-semibold">${price}</p>

          {/* Description */}
          <p className="text-gray-700 leading-relaxed">{description}</p>

          {/* Category */}
          <p className="text-sm text-gray-500">
            <span className="font-semibold">Category:</span> {category}
          </p>

          {/* Add to Cart */}
          <AddTocart _id={_id} />
        </div>
      </div>

      {/* Customer Feedback */}
      <div className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold">Customer Feedback</h2>

        {/* Comment Input */}
        <From _id={_id} feedback={feedback} />
      </div>
    </div>
  );
}
