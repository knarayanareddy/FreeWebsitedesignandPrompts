export default function FAQPage() {
  return (
    <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">FAQ</h1>
      <div className="space-y-6">
        <div className="reveal">
          <h2 className="text-xl font-bold text-white mb-2">Are your walkers insured?</h2>
          <p className="text-gray-300">
            Yes. All of our walkers are vetted, bonded, and fully insured for your peace of mind.
          </p>
        </div>
        <div className="reveal">
          <h2 className="text-xl font-bold text-white mb-2">How do I track my dog's walk?</h2>
          <p className="text-gray-300">
            Every walk is GPS-tracked. You'll receive real-time location updates and a detailed report.
          </p>
        </div>
      </div>
    </section>
  );
}
