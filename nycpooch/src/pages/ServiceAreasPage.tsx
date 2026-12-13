export default function ServiceAreasPage() {
  return (
    <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">Service Areas</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="reveal">
          <h2 className="text-2xl font-bold text-white mb-4">Manhattan</h2>
          <p className="text-gray-300 mb-4">
            Serving all neighborhoods from the Financial District to Inwood.
          </p>
        </div>
        <div className="reveal">
          <h2 className="text-2xl font-bold text-white mb-4">Brooklyn</h2>
          <p className="text-gray-300 mb-4">
            Serving Brooklyn Heights, Williamsburg, and many more neighborhoods.
          </p>
        </div>
      </div>
    </section>
  );
}
