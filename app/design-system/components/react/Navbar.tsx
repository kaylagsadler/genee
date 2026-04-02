'use client'

import { ArrowRight, Menu } from '../../icons/react'
import Button from './Button'
import NavLink from './NavLink'

import '../navbar.css'
import '../nav-link.css'

export default function Navbar({ visible }: { visible?: boolean }) {
  return (
    <div className="navbar-wrapper">
      <header className={`navbar ${visible ? 'navbar-reveal' : 'opacity-0'}`}>
        <div className="navbar__logo-container">
          <a href="/" aria-label="genee home">
            <img
              className="navbar__logo"
              src="/genee-logo-desktop.png"
              alt="genee logo"
            />
          </a>
        </div>

        <div className="navbar__links-container">
          <nav className="navbar__links" aria-label="Main navigation">
            <NavLink href="#services" label="Services" />
            <NavLink href="#how-it-works" label="How it works" />
            <NavLink href="#pricing" label="Pricing" />
            <NavLink href="#resources" label="Resources" />
            <NavLink href="#faq" label="FAQ" />
            <NavLink href="#reviews" label="Reviews" />
          </nav>
        </div>

        <div className="navbar__right">
          <NavLink href="#login" label="Log in" className="navbar__login" />
          <div className="navbar__cta">
            <Button variant="tertiary" label="Get started" iconRight={<ArrowRight />} />
          </div>
          <button className="navbar__menu-btn" aria-label="Open menu">
            <Menu />
          </button>
        </div>
      </header>
    </div>
  )
}

