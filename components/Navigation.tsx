'use client'

import Link from 'next/link'

export default function Navigation() {
  return (
    <header>
      <div className="logo">
        <img src="vpr-logo.png" alt="VPR Detail LLC Logo" style={{height: '50px'}} />
      </div>
      <nav>
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#pricing">Packages</a>
        <a href="#spanish">Español</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  )
}
