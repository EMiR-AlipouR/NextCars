import Link from "next/link";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-2xl font-extrabold text-indigo-600 tracking-wide"
          >
            Shop<span className="text-gray-900">Zone</span>
          </Link>

          <nav className="flex items-center gap-8 text-gray-600 font-medium">
            <Link href="/" className="hover:text-indigo-600 transition">
              Home
            </Link>
            <Link href="/cars" className="hover:text-indigo-600 transition">
              Products
            </Link>
            <Link href="/about" className="hover:text-indigo-600 transition">
              About
            </Link>
          </nav>

          <button className="bg-indigo-600 hover:bg-indigo-700 transition text-white px-4 py-2 rounded-xl shadow">
            Cart 🛒
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-10">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="text-xl font-bold text-white">ShopZone</h2>
            <p className="text-sm mt-2">
              Discover your favorite products with the best prices.
            </p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">
              Instagram
            </a>
            <a href="#" className="hover:text-white transition">
              GitHub
            </a>
            <a href="#" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 text-center py-4 text-sm text-gray-500">
          © 2026 ShopZone. All rights reserved.
        </div>
      </footer>
    </div>
  );
}