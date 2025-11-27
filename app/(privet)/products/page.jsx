import React from "react";
import ProductsCard from "../../componetns/Card";

const page = async () => {
  const res = await fetch(
    "https://server-shuvomallik999-5115-shuvo-malliks-projects.vercel.app/products"
  );
  const products = await res.json();
  return (
    <div className="p-5">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {products.map((product) => (
          <ProductsCard key={product._id} product={product}></ProductsCard>
        ))}
      </div>
    </div>
  );
};

export default page;
