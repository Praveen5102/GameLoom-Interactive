"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import "./Navbar.css";
import GL_Logo from "@/public/images/GL_LOGO.png";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // lock body scroll when menu is open
  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="navbar-dark">
      <div className="horizontal-centred-space-between-container">
        {/* Left side */}
        <div className="nav-bar-left-container">
          <div className="logo-container">
            <Link href="/home">
              <Image
                src={GL_Logo}
                alt="GameLoom Logo"
                className="navbar-logo"
                priority
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <nav className="nav-menu desktop">
            <Link href="/games" className="white-nav-link" onClick={closeMenu}>
              Games
            </Link>
            <Link href="/events" className="white-nav-link">
              Events
            </Link>
            <Link href="/media" className="white-nav-link">
              Media
            </Link>
            <Link href="/blog" className="white-nav-link">
              Blog
            </Link>
            <Link href="/team" className="white-nav-link">
              Team
            </Link>
          </nav>
        </div>

        {/* Desktop Buttons */}
        <div className="navbar-button-container desktop">
          <Link href="/auth/sign-up" className="light-button">
            SIGN UP
          </Link>
          <Link href="/auth/login-page" className="primary-button">
            LOG IN
          </Link>
        </div>

        {/* Hamburger */}
        <button
          aria-label="Open mobile menu"
          className={`menu-button ${isMenuOpen ? "active" : ""}`}
          onClick={() => setIsMenuOpen((v) => !v)}
        >
          <span className="menu-line" />
          <span className="menu-line" />
          <span className="menu-line" />
        </button>
      </div>

      {/* Mobile Fullscreen Overlay (kept in DOM for smooth close animation) */}
      <div className={`mobile-menu-overlay ${isMenuOpen ? "open" : ""}`}>
        <div className="mobile-menu-content">
          <Link href="/games" className="white-nav-link" onClick={closeMenu}>
            Games
          </Link>
          <Link href="/events" className="white-nav-link" onClick={closeMenu}>
            Events
          </Link>
          <Link href="/media" className="white-nav-link" onClick={closeMenu}>
            Media
          </Link>
          <Link href="/blog" className="white-nav-link" onClick={closeMenu}>
            Blog
          </Link>
          <Link href="/team" className="white-nav-link" onClick={closeMenu}>
            Team
          </Link>

          <div className="navbar-button-container mobile">
            <Link
              href="/auth/sign-up"
              className="light-button"
              onClick={closeMenu}
            >
              SIGN UP
            </Link>
            <Link
              href="/auth/login-page"
              className="primary-button"
              onClick={closeMenu}
            >
              LOG IN
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
