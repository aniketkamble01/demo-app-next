import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white text-black border-b border-zinc-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Minimalist Logo */}
        <div className="text-lg font-bold tracking-tight">
          MINIMAL.
        </div>

        {/* Simple Navigation Links */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium text-zinc-600">
          <Link href="/" className="hover:text-black transition-colors duration-200">
            Home
          </Link>
          <Link href="#" className="hover:text-black transition-colors duration-200">
            Features
          </Link>
          <Link href="#" className="hover:text-black transition-colors duration-200">
            Pricing
          </Link>
          <Link href="#" className="hover:text-black transition-colors duration-200">
            Contact
          </Link>
        </nav>

        {/* Action Button - Pure Black */}
        <div>
          <button className="cursor-pointer bg-black hover:bg-zinc-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200">
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
}