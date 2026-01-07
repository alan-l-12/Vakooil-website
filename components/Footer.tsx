'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary border-t-4 border-primary py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          {/* Logo Section */}
          <div className="text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary via-accent to-yellow-400 bg-clip-text text-transparent mb-2">
              Vako Oil
            </h3>
            <p className="text-gray-400 text-sm">
              Emirates Oil (U.A.E)
            </p>
          </div>

          {/* (Social icons removed – keep empty flex or remove whole block) */}
          {/* <div className="flex items-center gap-6"></div> */}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mb-6" />

        {/* Copyright Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-gray-400 text-sm">
          <p className="text-center md:text-left">
            © {currentYear} Vako Oil. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
