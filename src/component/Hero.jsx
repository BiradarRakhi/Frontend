function Hero() {
  return (
    <section className="bg-gray-100 py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">

        <div className="md:w-1/2">
          <h1 className="text-5xl font-bold mb-6">
            Unlock Your Full Potential
          </h1>

          <p className="text-lg text-gray-600 mb-8">
            Discover practical strategies, powerful habits,
            and proven techniques to achieve success in your
            personal and professional life.
          </p>

          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Buy Now
            </button>

            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50">
              Read Sample
            </button>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1544947950-fa07a98d237f"
            alt="Book Cover"
            className="w-72 rounded-lg shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;