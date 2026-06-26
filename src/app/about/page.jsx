export default function About() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900">
          About <span className="text-indigo-700">NextCars</span>
        </h2>
        <p className="text-gray-500 mt-3">
          The easiest way to find your perfect car online
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left content */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Who we are
          </h3>

          <p className="text-gray-600 leading-7 mb-4">
            NextCars is a modern car marketplace where you can explore,
            compare, and find the best cars based on your budget and taste.
            We focus on simplicity, speed, and clean user experience.
          </p>

          <p className="text-gray-600 leading-7">
            Whether you're looking for luxury, sport, or economy cars,
            we help you make the right decision with up-to-date listings
            and smart filtering tools.
          </p>

          <button className="mt-6 px-6 py-3 bg-indigo-700 text-white rounded-xl hover:bg-indigo-800 transition">
            Browse Cars
          </button>
        </div>

        {/* Right content */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border">
          <h4 className="text-xl font-semibold mb-4 text-gray-800">
            Why choose us?
          </h4>

          <ul className="space-y-3 text-gray-600">
            <li>🚗 Wide selection of cars</li>
            <li>⚡ Fast and smooth filtering</li>
            <li>💰 Best price comparison</li>
            <li>🔒 Trusted listings</li>
            <li>📱 Mobile friendly design</li>
          </ul>
        </div>
      </div>
    </section>
  );
}