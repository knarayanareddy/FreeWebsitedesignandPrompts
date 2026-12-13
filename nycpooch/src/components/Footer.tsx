export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Dog Walker NYC</h3>
            <p className="text-gray-400 text-sm">
              Premium dog walking in Manhattan & Brooklyn
            </p>
          </div>
          <div>
            <h4 className="font-medium text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="/how-it-works" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="/pricing" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="/team" className="hover:text-white transition-colors">Team</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/pup-reports" className="hover:text-white transition-colors">Pup reports</a></li>
              <li><a href="/service-areas" className="hover:text-white transition-colors">Service areas</a></li>
              <li><a href="/faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="/misc/terms-of-service" className="hover:text-white transition-colors">Terms & Services</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-white mb-4">Contact</h4>
            <p className="text-sm text-gray-400">
              212-874-6335
            </p>
            <p className="text-sm text-gray-400 mt-2">
              <a href="https://www.timetopet.com/portal/nyc-pooch" className="hover:text-white transition-colors">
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
