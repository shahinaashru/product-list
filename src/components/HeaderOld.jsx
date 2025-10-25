import React from "react";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

// Make sure this is defined
const links = [
  { name: "Home", href: "#" },
  { name: "Products", href: "#" },
  { name: "About", href: "#" },
  { name: "Contact", href: "#" },
];
export default function HeaderOld() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <header className="bg-gray-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 text-2xl font-bold">MyStore</div>

            {/* Desktop links */}
            <nav className="hidden md:flex space-x-6">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-blue-400 transition"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded-md hover:bg-gray-700 focus:outline-none"
              >
                {mobileOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-gray-800">
            <nav className="px-2 pt-2 pb-4 space-y-1">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-2 rounded-md hover:bg-gray-700"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
