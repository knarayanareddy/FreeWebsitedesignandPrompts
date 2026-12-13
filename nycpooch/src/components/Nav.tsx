import { useState } from 'react';

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a] border-b border-[#1a1a1a] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0">
            <a href="/" className="text-xl font-bold text-white">
              Dog Walker NYC
            </a>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            <a href="/about" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">About</a>
            <a href="/how-it-works" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">How it works</a>
            <a href="/pricing" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">Pricing</a>
            <a href="/team" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">Team</a>
            <a href="/pup-reports" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">Pup reports</a>
            <a href="/service-areas" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">Service areas</a>
            <a href="/faq" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">FAQ</a>
            <a href="/#meet-greet" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Book free meet & greet
            </a>
          </div>
          <div className="flex items-center sm:ml-auto">
            <button 
              onClick={toggleMenu}
              className="sm:hidden px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
            >
              <svg 
                className="h-6 w-6" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>

    <div className={isOpen ? 'fixed top-0 left-0 w-full h-screen bg-[#0a0a0a] z-50' : 'hidden'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex flex-col h-full">
          <div className="flex-1 flex items-center justify-center">
            <a href="/" className="text-xl font-bold text-white">
              Dog Walker NYC
            </a>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <a href="/about" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              About
            </a>
            <a href="/how-it-works" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              How it works
            </a>
            <a href="/pricing" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Pricing
            </a>
            <a href="/team" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Team
            </a>
            <a href="/pup-reports" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Pup reports
            </a>
            <a href="/service-areas" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Service areas
            </a>
            <a href="/faq" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              FAQ
            </a>
            <a href="/#meet-greet" className="px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Book free meet & greet
            </a>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}