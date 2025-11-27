import Hero from "./componetns/Hero";
import Newsletter from "./componetns/NewsLater";
import ProductsCard from "./componetns/Card";

export default async function Home() {
  const res = await fetch(
    "https://server-shuvomallik999-5115-shuvo-malliks-projects.vercel.app/products",
    {
      cache: "no-store",
    }
  );
  const products = await res.json();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Hero Section */}
      <Hero />

      {/* Newsletter */}
      <Newsletter />

      {/* Products Grid */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center md:text-left">
          Our Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.length === 0 ? (
            <p className="text-center col-span-full text-gray-500">
              No products available.
            </p>
          ) : (
            products.map((product) => (
              <ProductsCard key={product._id} product={product} />
            ))
          )}
        </div>
      </section>
    </div>
  );
}
