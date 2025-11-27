export default function Newsletter() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-4xl mx-auto text-center px-4">
        
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Join Our Newsletter
        </h2>

        <p className="text-gray-600 mt-3">
          Subscribe to get updates on new products, special discounts, and exclusive offers.
        </p>

        <form
          className="mt-8 flex flex-col md:flex-row items-center gap-3 justify-center"
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full md:w-96 px-5 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
            required
          />

          <button
            type="submit"
            className="my-btn"
          >
            Subscribe
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-4">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
