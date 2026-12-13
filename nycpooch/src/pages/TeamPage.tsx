export default function TeamPage() {
  return (
    <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">Meet the Team</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="reveal bg-gray-900/50 backdrop-blur-sm rounded-xl p-6">
          <div className="h-20 w-20 rounded-full bg-gray-700 mb-4"></div>
          <h2 className="text-xl font-bold text-white">Alex Martinez</h2>
          <p className="text-gray-300 text-sm mt-1">Lead Walker</p>
        </div>
        <div className="reveal bg-gray-900/50 backdrop-blur-sm rounded-xl p-6">
          <div className="h-20 w-20 rounded-full bg-gray-700 mb-4" style={{ animationDelay: '100ms' }}></div>
          <h2 className="text-xl font-bold text-white">Sarah Chen</h2>
          <p className="text-gray-300 text-sm mt-1">Senior Walker</p>
        </div>
        <div className="reveal bg-gray-900/50 backdrop-blur-sm rounded-xl p-6">
          <div className="h-20 w-20 rounded-full bg-gray-700 mb-4" style={{ animationDelay: '200ms' }}></div>
          <h2 className="text-xl font-bold text-white">Mike Rodriguez</h2>
          <p className="text-gray-300 text-sm mt-1">Walker</p>
        </div>
      </div>
    </section>
  );
}
