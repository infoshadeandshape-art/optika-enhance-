"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown } from "lucide-react"

interface NavChild {
  href: string
  label: string
}

interface NavLink {
  href: string
  label: string
  children?: NavChild[]
}

const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  {
    href: "/products",
    label: "Products",
    children: [
      { href: "/products/acutus", label: "Acutus" },
      { href: "/products/single-vision", label: "Single Vision" },
      { href: "/products/transition", label: "Transition" },
    ],
  },
  { href: "/solutions", label: "Solutions" },
  { href: "/contact", label: "Contact Us" },
  { href: "/try-on", label: "Try-On" },
]

export function Navigation({ bgColorClass = 'bg-white', textColorClass = "text-black" }: { bgColorClass?: string, textColorClass?: string }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null)
  const pathname = usePathname()

  // Filter out the link for the current active page, but always keep
  // items with a sub-menu so their categories stay reachable
  const filteredLinks = navLinks.filter((link) => link.children || link.href !== pathname)

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
    setOpenSubMenu(null)
  }

  return (
    <header className={`sticky top-0 left-0 px-6 right-0 lg:px-26 2xl:px-50  z-50 transition-colors duration-500 ${bgColorClass} `}>
      <nav className={` flex 2xl:h-[80px] h-[60px] items-center justify-between  ${textColorClass}`}>
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-inter)",
            fontWeight: 700, fontOpticalSizing: "auto",
          }}
          className={`text-xl font-bold tracking-tight  sm:text-2xl transition-opacity hover:opacity-70 ${textColorClass}`}
        >
          Optika
        </Link>

        {/* Desktop Navigation - Center */}
        <ul className="hidden items-center gap-4 md:flex lg:gap-6 xl:gap-8">
          {filteredLinks.map((link) =>
            link.children ? (
              <li key={link.href} className="group relative">
                <Link
                  href={link.href}
                  className={`inline-flex items-center gap-1 transition-opacity hover:opacity-70 font-inter font-normal tracking-[0.02em] ${textColorClass}`}
                  aria-haspopup="true"
                >
                  {link.label}
                  <ChevronDown
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                    aria-hidden="true"
                  />
                </Link>

                {/* Sub navigation dropdown: opens on hover and keyboard focus.
                    The pt-3 wrapper bridges the gap below the trigger so the
                    panel does not close while moving the cursor down */}
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="min-w-[210px] rounded-md border border-gray-100 bg-white py-2 shadow-lg">
                    {link.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block px-5 py-2.5 font-inter text-sm font-normal tracking-[0.02em] text-black transition-colors hover:bg-gray-50 hover:text-gray-600"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ) : (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`transition-opacity hover:opacity-70 font-inter font-normal tracking-[0.02em] ${textColorClass}`}
                >
                  {link.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        {/* Partners Link - Desktop */}
        <Link
          href="/partners"
          className={`hidden transition-opacity hover:opacity-70 md:block font-inter font-normal tracking-[0.02em] ${textColorClass}`}
        >
          / For Partners
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className={`inline-flex items-center justify-center rounded-md p-2 transition-opacity hover:opacity-70 md:hidden ${textColorClass}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`transform  overflow-hidden transition-all duration-300 ease-in-out md:hidden ${mobileMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="max-h-[80vh] overflow-y-auto border-t border-gray-100 bg-white px-4 py-4 sm:px-6">
          <ul className="flex flex-col gap-4">
            {filteredLinks.map((link) =>
              link.children ? (
                <li key={link.href}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between text-black transition-colors hover:text-gray-600"
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontWeight: 400,
                      fontSize: "20px",
                      lineHeight: "150%",
                      letterSpacing: "0.02em"
                    }}
                    onClick={() => setOpenSubMenu(openSubMenu === link.href ? null : link.href)}
                    aria-expanded={openSubMenu === link.href}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-200 ${openSubMenu === link.href ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openSubMenu === link.href ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <ul className="mt-3 flex flex-col gap-3 border-l border-gray-200 pl-4">
                      <li>
                        <Link
                          href={link.href}
                          className="block text-black transition-colors hover:text-gray-600"
                          style={{
                            fontFamily: "var(--font-inter)",
                            fontWeight: 400,
                            fontSize: "17px",
                            lineHeight: "150%",
                            letterSpacing: "0.02em"
                          }}
                          onClick={closeMobileMenu}
                        >
                          All Products
                        </Link>
                      </li>
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block text-black transition-colors hover:text-gray-600"
                            style={{
                              fontFamily: "var(--font-inter)",
                              fontWeight: 400,
                              fontSize: "17px",
                              lineHeight: "150%",
                              letterSpacing: "0.02em"
                            }}
                            onClick={closeMobileMenu}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block text-black transition-colors hover:text-gray-600"
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontWeight: 400,
                      fontSize: "20px",
                      lineHeight: "150%",
                      letterSpacing: "0.02em"
                    }}
                    onClick={closeMobileMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
            <li className="border-t border-gray-100 pt-4">
              <Link
                href="/partners"
                className="block text-black transition-colors hover:text-gray-600"
                style={{
                  fontFamily: "'Inter', inter-serif",
                  fontWeight: 400,
                  fontSize: "20px",
                  lineHeight: "150%",
                  letterSpacing: "0.02em"
                }}
                onClick={closeMobileMenu}
              >
                / For Partners
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
