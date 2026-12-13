import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  useEffect(() => {
    // Initialize hero entrance animations
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .hero-animate .el-1 { animation: fadeInUp 0.6s var(--ease-hero) forwards; animation-delay: 0ms; }
      .hero-animate .el-2 { animation: fadeInUp 0.6s var(--ease-hero) forwards; animation-delay: 100ms; }
      .hero-animate .el-3 { animation: fadeInUp 0.6s var(--ease-hero) forwards; animation-delay: 200ms; }
      .hero-animate .el-4 { animation: fadeInUp 0.6s var(--ease-hero) forwards; animation-delay: 300ms; }
      .hero-animate .el-5 { animation: fadeInUp 0.6s var(--ease-hero) forwards; animation-delay: 500ms; }
      .hero-animate .el-6 { animation: fadeInUp 0.6s var(--ease-hero) forwards; animation-delay: 700ms; }
      .hero-animate .el-7 { animation: fadeInUp 0.6s var(--ease-hero) forwards; animation-delay: 900ms; }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a] relative overflow-hidden hero-animate">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-2xl">
          <div className="el-1 text-3xl sm:text-4xl font-bold text-white">
            Premium Dog Walking
          </div>
          <div className="el-2 text-lg sm:text-xl text-gray-300 mt-2">
            Vetted, insured walkers exploring the best of Manhattan & Brooklyn
          </div>
          <div className="el-3 mt-6 sm:mt-0">
            <button 
              className="bg-[#f97316] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-orange-600 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
            >
              Book free meet & greet
            </button>
          </div>
          <div className="el-4 mt-6 sm:mt-0">
            <Link to="/pricing" className="ml-4 bg-white/20 text-white px-4 py-2 rounded-full text-sm hover:bg-white/30 transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2">
              View rates
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
