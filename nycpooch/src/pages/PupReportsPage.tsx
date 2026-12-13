export default function PupReportsPage() {
  return (
    <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">Pup Reports</h1>
      <p className="text-gray-300 mb-8">
        Daily progress reports for every pup we walk. View your pup's reports below.
      </p>
      <div className="space-y-4">
        <div className="reveal bg-gray-900/50 backdrop-blur-sm rounded-xl p-6">
          <h2 className="text-lg font-bold text-white">Luna's Walk - Dec 12</h2>
          <p className="text-gray-300 text-sm">5 minutes, neighborhood walk, good behavior</p>
        </div>
        <div className="reveal bg-gray-900/50 backdrop-blur-sm rounded-xl p-6">
          <h2 className="text-lg font-bold text-white">Biscuit's Walk - Dec 11</h2>
          <p className="text-gray-300 text-sm">30 minutes, park walk, excellent manners</p>
        </div>
      </div>
    </section>
  );
}
