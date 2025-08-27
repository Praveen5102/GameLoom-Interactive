"use client";
import Link from "next/link";
import "./Footer.css";
import { useTheme } from "../../context/ThemeContext";

export default function Footer() {
  const { theme, toggleTheme } = useTheme();
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="horizontal-space-between-container">
          {/* Left section: Logo + Buttons */}
          <div className="vertical-container">
            <div className="footer-logo-wrapper">
              <img
                src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/60cc626e9fee237f63b6d591_Logo Imverse.png"
                loading="lazy"
                alt="Footer Logo"
                className="footer-logo"
              />
            </div>

            {/* ✅ Side-by-side buttons */}
            <div className="button-container">
              <Link href="auth/sign-up" className="light-button w-inline-block">
                SIGN UP
              </Link>
              <Link
                href="auth/login-page"
                className="primary-button w-inline-block"
              >
                LOG IN
              </Link>
            </div>
          </div>

          {/* Footer links section */}
          <div className="footer-wrapper">
            <div className="footer-column right-margin-80">
              <Link href="games" className="white-footer-link">
                Games
              </Link>
              <Link href="events" className="white-footer-link">
                Events
              </Link>
              <Link href="media" className="white-footer-link">
                Media
              </Link>
              <Link href="blog" className="white-footer-link">
                Blog
              </Link>
              <Link href="team" className="white-footer-link">
                Team
              </Link>
            </div>
            <div className="footer-column right-margin-80">
              <Link href="about" className="white-footer-link">
                About
              </Link>
              <Link href="job-post" className="white-footer-link">
                Jobs
              </Link>
              <Link href="press" className="white-footer-link">
                Press
              </Link>
              <Link href="contact" className="white-footer-link">
                Contact
              </Link>
              <Link href="betatesting" className="white-footer-link">
                Beta Testing
              </Link>
            </div>
            <div className="footer-column">
              <Link href="/licensing" className="white-footer-link">
                Licensing
              </Link>
              <Link href="/styleguide" className="white-footer-link">
                Style Guide
              </Link>
              <Link href="/changelog" className="white-footer-link">
                Changelog
              </Link>
              <a
                href="#"
                className="white-footer-link"
                onClick={(e) => {
                  e.preventDefault();
                  toggleTheme();
                }}
              >
                {theme === "light" ? "Dark" : "Light"} version
              </a>
            </div>
          </div>

          {/* Social links */}
          <div className="footer-column social">
            <h4 className="bottom-margin-20">
              Let’s stay
              <br />
              <span className="purple-highlight">connected</span>
            </h4>
            <div className="bottom-margin-20">
              <div className="social-wrapper">
                <Link
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link w-inline-block"
                >
                  <img
                    src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601b08bd8bcb4b4ef28f2de8_facebook.svg"
                    alt="Facebook"
                  />
                </Link>
                <Link
                  href="https://twitter.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link w-inline-block"
                >
                  <img
                    src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601b08bdbce5fc7b3f3167f3_twitter.svg"
                    alt="Twitter"
                  />
                </Link>
                <Link
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link w-inline-block"
                >
                  <img
                    src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601b08bd4bc0851cafae8b4f_instagram.svg"
                    alt="Instagram"
                  />
                </Link>
                <Link
                  href="https://www.twitch.tv/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link w-inline-block"
                >
                  <img
                    src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601b08bd7148a021b66c4f89_export.svg"
                    alt="Twitch"
                  />
                </Link>
              </div>
            </div>
            <div className="social-wrapper">
              <Link
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                className="social-link w-inline-block"
              >
                <img
                  src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601b08bd4bc0850784ae8b4d_youtube.svg"
                  alt="YouTube"
                />
              </Link>
              <Link
                href="https://store.steampowered.com/"
                target="_blank"
                rel="noreferrer"
                className="social-link w-inline-block"
              >
                <img
                  src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601b08bdf3122178cbf82822_steam.svg"
                  alt="Steam"
                />
              </Link>
              <Link
                href="https://www.pinterest.ru/"
                target="_blank"
                rel="noreferrer"
                className="social-link w-inline-block"
              >
                <img
                  src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601b08bdbce5fc20453167f2_pinterest.svg"
                  alt="Pinterest"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="grey-line margins-30"></div>

        {/* Copyright */}
        <div className="copyright-text">
          Designed by{" "}
          <Link href="/" target="_blank" rel="noreferrer">
            GameLoomInteractive
          </Link>
        </div>
      </div>
    </footer>
  );
}
