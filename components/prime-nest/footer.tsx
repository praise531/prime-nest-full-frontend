import Link from "next/link"
import { Twitter, Linkedin, Facebook } from "lucide-react"

const platformLinks = [
  { name: "Marketplace", href: "/marketplace" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "Pricing", href: "/pricing" },
  { name: "Security", href: "/trust-security" },
]

const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Careers", href: "#" },
  { name: "Press", href: "#" },
]

const legalLinks = [
  { name: "Privacy Policy", href: "#" },
  { name: "Terms of Service", href: "#" },
  { name: "Cookie Policy", href: "#" },
  { name: "Compliance", href: "#" },
]

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white mb-4">
              <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                  <path d="M16 6L6 14V26H12V18H20V26H26V14L16 6Z" fill="white" />
                </svg>
              </div>
              Prime Nest
            </Link>
            <p className="text-slate-400 text-sm">
              Secure real estate transactions for the modern world. Buy, sell, and invest with confidence.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-6">
              Platform
            </h4>
            <ul className="flex flex-col gap-3">
              {platformLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-teal-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-6">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-teal-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-6">
              Legal
            </h4>
            <ul className="flex flex-col gap-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 text-sm hover:text-teal-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-700">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Prime Nest. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-9 h-9 bg-slate-700 rounded-full flex items-center justify-center text-slate-300 hover:bg-teal-600 hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 bg-slate-700 rounded-full flex items-center justify-center text-slate-300 hover:bg-teal-600 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 bg-slate-700 rounded-full flex items-center justify-center text-slate-300 hover:bg-teal-600 hover:text-white transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
