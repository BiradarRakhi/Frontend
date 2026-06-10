function Features() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <h2 className="text-4xl font-bold text-center mb-4">
        Why Read This Book?
      </h2>

      <p className="text-center text-gray-600 mb-12">
        Discover the key benefits that will help you grow,
        succeed, and unlock your full potential.
      </p>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center">
          <div className="text-5xl mb-4">📘</div>

          <h3 className="text-2xl font-semibold mb-3">
            Practical Lessons
          </h3>

          <p className="text-gray-600">
            Easy-to-follow techniques and actionable steps
            that can be applied in your daily life.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center">
          <div className="text-5xl mb-4">🌟</div>

          <h3 className="text-2xl font-semibold mb-3">
            Real-Life Examples
          </h3>

          <p className="text-gray-600">
            Learn from inspiring success stories and
            experiences of successful individuals.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center">
          <div className="text-5xl mb-4">🚀</div>

          <h3 className="text-2xl font-semibold mb-3">
            Personal Growth
          </h3>

          <p className="text-gray-600">
            Build confidence, discipline, leadership,
            and a mindset focused on success.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Features;