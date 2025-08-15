"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import "./Navbar.css";
import GL_Logo from "@/public/images/GL_LOGO.png";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="navbar-dark">
      <div className="horizontal-centred-space-between-container">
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

          <nav className="nav-menu desktop">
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

        <div className="navbar-button-container desktop">
          <Link href="/auth/sign-up" className="light-button">
            SIGN UP
          </Link>
          <Link href="/auth/login-page" className="primary-button">
            LOG IN
          </Link>
        </div>

        {/* Hamburger */}
        <div className="menu-button" onClick={() => setIsMenuOpen(true)}>
          <div className="menu-line"></div>
          <div className="menu-line"></div>
          <div className="menu-line"></div>
        </div>
      </div>

      {/* Mobile Fullscreen Overlay */}
      {isMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="close-button" onClick={() => setIsMenuOpen(false)}>
            ✕
          </div>
          <div className="mobile-menu-content">
            {/* Games Dropdown (Mobile Only) */}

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

            <div className="navbar-button-container mobile">
              <Link href="/utility-pages/sign-up.html" className="light-button">
                SIGN UP
              </Link>
              <Link
                href="/utility-pages/login-page.html"
                className="primary-button"
              >
                LOG IN
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
