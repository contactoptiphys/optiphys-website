import React, { useState, useEffect } from 'react'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import Logo from '../ui/Logo'
import { navLinks } from '../../config/footer'

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-6">
      <nav
        aria-label="Main"
        className={`glass-bar relative mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 rounded-2xl pl-3 pr-2.5 sm:pl-4 md:pl-5 transition-shadow duration-300 ${
          isScrolled ? 'shadow-[0_18px_40px_-20px_rgba(23,25,30,0.35)]' : ''
        }`}
      >
        {/* Logo */}
        <a
          href="#top"
          onClick={closeMenu}
          aria-label="OptiPhys — back to top"
          className="flex items-center flex-shrink-0"
        >
          <Logo size={48} />
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-0.5 whitespace-nowrap text-sm text-ink-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 transition-colors hover:bg-black/[0.04] hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <Button href="/contact" variant="ghost" size="sm" className="hidden lg:inline-flex">
            Contact Us
          </Button>
          <Button href="/login" variant="ghost" size="sm" className="hidden lg:inline-flex">
            Log in
          </Button>
          <Button href="/signup" size="sm" className="hidden lg:inline-flex">
            Sign up
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full text-ink hover:bg-black/5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <Icon name={mobileMenuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute right-0 top-[4.5rem] w-64 rounded-2xl border border-black/[0.06] bg-white p-2 shadow-[0_18px_40px_-20px_rgba(23,25,30,0.35)]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="block rounded-xl px-3 py-2.5 text-sm text-ink hover:bg-black/[0.04]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-1 grid grid-cols-2 gap-2 border-t border-black/[0.06] pt-2">
              <Button href="/contact" variant="ghost" size="md" className="col-span-2">
                Contact Us
              </Button>
              <Button href="/login" variant="secondary" size="md">Log in</Button>
              <Button href="/signup" size="md">Sign up</Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header
