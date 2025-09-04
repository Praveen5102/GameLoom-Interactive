"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import "./Navbar.css";
import GL_Logo from "@/public/images/GL_LOGO.png";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGamesDropdownOpen, setIsGamesDropdownOpen] = useState(false);
  const [isMobileGamesDropdownOpen, setIsMobileGamesDropdownOpen] =
    useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);
  const closeDropdown = () => {
    setIsGamesDropdownOpen(false);
  };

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
            <div className="games-menu">
              <Link
                href="/games"
                className={`white-nav-link ${
                  pathname.startsWith("/games") ? "active" : ""
                }`}
                onClick={closeMenu}
              >
                Games
              </Link>
              <button
                className="down-arrow-btn"
                onClick={() => setIsGamesDropdownOpen((prev) => !prev)}
                aria-label="Toggle games dropdown"
              >
                <Image
                  src="/images/down-arrow.png"
                  alt="down-arrow"
                  width={18}
                  height={18}
                  className={`game-type-button-arrow ${
                    isGamesDropdownOpen ? "rotated" : ""
                  }`}
                />
              </button>

              {isGamesDropdownOpen && (
                <div className="mega-dropdown">
                  <div className="mega-header">
                    <h1>Games</h1>
                    <p>
                      Lorem ipsum dolor sit amet, consec tetur adipisicing elit.
                    </p>
                  </div>

                  <div className="mega-games">
                    <Link
                      href="/games/mage-quest"
                      className="mega-game"
                      onClick={closeDropdown}
                    >
                      <div className="mega-game-content">
                        <h2>Mage Quest</h2>
                        <p>
                          Lorem ipsum dolor sit amet, consec tetur adipiscing
                          elit.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/games/starfleet"
                      className="mega-game"
                      onClick={closeDropdown}
                    >
                      <div className="mega-game-content">
                        <h2>Starfleet</h2>
                        <p>
                          Lorem ipsum dolor sit amet, consec tetur adipiscing
                          elit.
                        </p>
                      </div>
                    </Link>

                    <Link
                      href="/games/dungeon-runner"
                      className="mega-game"
                      onClick={closeDropdown}
                    >
                      <div className="mega-game-content">
                        <h2>Dungeon Runner</h2>
                        <p>
                          Lorem ipsum dolor sit amet, consec tetur adipiscing
                          elit.
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/events"
              className={`white-nav-link ${
                pathname === "/events" ? "active" : ""
              }`}
            >
              Events
            </Link>
            <Link
              href="/media"
              className={`white-nav-link ${
                pathname === "/media" ? "active" : ""
              }`}
            >
              Media
            </Link>
            <Link
              href="/blog"
              className={`white-nav-link ${
                pathname === "/blog" ? "active" : ""
              }`}
            >
              Blog
            </Link>
            <Link
              href="/team"
              className={`white-nav-link ${
                pathname === "/team" ? "active" : ""
              }`}
            >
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

      {/* Mobile Fullscreen Overlay */}
      <div className={`mobile-menu-overlay ${isMenuOpen ? "open" : ""}`}>
        <button className="close-button" onClick={closeMenu}>
          ✕
        </button>
        <div className="mobile-menu-content">
          <div className="games-menu">
            <Link
              href="/games"
              className={`white-nav-link ${
                pathname.startsWith("/games") ? "active" : ""
              }`}
              onClick={closeMenu}
            >
              Games
            </Link>
            {/* Mobile Games Dropdown */}
            <button
              className="down-arrow-btn"
              onClick={() => setIsMobileGamesDropdownOpen((prev) => !prev)}
              aria-label="Toggle mobile games dropdown"
            >
              <Image
                src="/images/down-arrow.png"
                alt="down-arrow"
                width={18}
                height={18}
                className={`game-type-button-arrow ${
                  isMobileGamesDropdownOpen ? "rotated" : ""
                }`}
              />
            </button>

            {isMobileGamesDropdownOpen && (
              <div className="mega-dropdown">
                <div className="mega-header">
                  <h1>Games</h1>
                  <p>
                    Lorem ipsum dolor sit amet, consec tetur adipisicing elit.
                  </p>
                </div>

                <div className="mega-games">
                  <Link
                    href="/games/mage-quest"
                    className="mega-game"
                    onClick={closeMenu}
                  >
                    <div className="mega-game-content">
                      <h2>Mage Quest</h2>
                      <p>
                        Lorem ipsum dolor sit amet, consec tetur adipiscing
                        elit.
                      </p>
                    </div>
                  </Link>
                  <Link
                    href="/games/starfleet"
                    className="mega-game"
                    onClick={closeMenu}
                  >
                    <h2>Starfleet</h2>
                    <p>
                      Lorem ipsum dolor sit amet, consec tetur adipiscing elit.
                    </p>
                  </Link>
                  <Link
                    href="/games/dungeon-runner"
                    className="mega-game"
                    onClick={closeMenu}
                  >
                    <h2>Dungeon Runner</h2>
                    <p>
                      Lorem ipsum dolor sit amet, consec tetur adipiscing elit.
                    </p>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/events"
            className={`white-nav-link ${
              pathname === "/events" ? "active" : ""
            }`}
            onClick={closeMenu}
          >
            Events
          </Link>
          <Link
            href="/media"
            className={`white-nav-link ${
              pathname === "/media" ? "active" : ""
            }`}
            onClick={closeMenu}
          >
            Media
          </Link>
          <Link
            href="/blog"
            className={`white-nav-link ${pathname === "/blog" ? "active" : ""}`}
            onClick={closeMenu}
          >
            Blog
          </Link>
          <Link
            href="/team"
            className={`white-nav-link ${pathname === "/team" ? "active" : ""}`}
            onClick={closeMenu}
          >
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
