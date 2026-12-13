import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const LINKS = [
  { to: '/about', label: 'About' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/team', label: 'Team' },
  { to: '/pup-reports', label: 'Pup reports' },
  { to: '/service-areas', label: 'Service areas' },
  { to: '/faq', label: 'FAQ' },
];

const linkCls =
  'px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors';

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll while the mobile overlay is open (matches the
  // behaviour documented in BUILD_LOG.md).
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a] border-b border-[#1a1a1a] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0">
              <Link to="/" className="text-xl font-bold text-white">
                Dog Walker NYC
              </Link>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:items-center">
              {LINKS.map((l) => (
                <Link key={l.to} to={l.to} className={linkCls}>
                  {l.label}
                </Link>
              ))}
              <Link to="/" className={linkCls}>
                Book free meet &amp; greet
              </Link>
            </div>
            <div className="flex items-center sm:ml-auto">
              <button
                onClick={() => setIsOpen((v) => !v)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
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

      {/* Mobile overlay stays mounted (visible/invisible) so open AND close animate. */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-[#0a0a0a] z-50 transition-opacity duration-300 ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex flex-col h-full">
            <div className="flex-1 flex items-center justify-center">
              <Link to="/" onClick={close} className="text-xl font-bold text-white">
                Dog Walker NYC
              </Link>
            </div>
            <div className="flex-1 flex flex-wrap items-center justify-center gap-2">
              {LINKS.map((l) => (
                <Link key={l.to} to={l.to} onClick={close} className={linkCls}>
                  {l.label}
                </Link>
              ))}
              <Link to="/" onClick={close} className={linkCls}>
                Book free meet &amp; greet
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
