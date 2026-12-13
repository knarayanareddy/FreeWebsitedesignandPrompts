export default function PricingPage() {
  return (
    <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">Pricing</h1>
      <div className="space-y-6">
        <div className="reveal bg-gray-900/50 backdrop-blur-sm rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-2">20 min Walk</h2>
          <p className="text-gray-300 mb-4">Perfect for a quick potty break</p>
          <p className="text-3xl font-bold text-white">$32</p>
          <p className="text-gray-400">per walk</p>
        </div>
        <div className="reveal bg-gray-900/50 backdrop-blur-sm rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-2">30 min Walk</h2>
          <p className="text-gray-300 mb-4">Our most popular option</p>
          <p className="text-3xl font-bold text-white">$42</p>
          <p className="text-gray-400">per walk</p>
        </div>
        <div className="reveal bg-gray-900/50 backdrop-blur-sm rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-2">60 min Walk</h2>
          <p className="text-gray-300 mb-4">For high-energy pups</p>
          <p className="text-3xl font-bold text-white">$68</p>
          <p className="text-gray-400">per walk</p>
        </div>
      </div>
    </section>
  );
}
