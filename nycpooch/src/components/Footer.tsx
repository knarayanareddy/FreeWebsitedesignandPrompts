import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Dog Walker NYC</h3>
            <p className="text-gray-400 text-sm">
              Premium dog walking in Manhattan &amp; Brooklyn
            </p>
          </div>
          <div>
            <h4 className="font-medium text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/how-it-works" className="hover:text-white transition-colors">How it works</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/team" className="hover:text-white transition-colors">Team</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/pup-reports" className="hover:text-white transition-colors">Pup reports</Link></li>
              <li><Link to="/service-areas" className="hover:text-white transition-colors">Service areas</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-white mb-4">Contact</h4>
            <p className="text-sm text-gray-400">
              <a href="tel:+12128746335" className="hover:text-white transition-colors">212-874-6335</a>
            </p>
            <p className="text-sm text-gray-400 mt-2">
              <a href="https://www.timetopet.com/portal/nyc-pooch" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                Client login
              </a>
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-[#1a1a1a] text-center text-sm text-gray-500">
          © 2026 Dog Walker NYC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
