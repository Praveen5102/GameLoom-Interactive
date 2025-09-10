"use client";

import "./games.css";
import Link from "next/link";
import Image from "next/image";

export default function GamesPage() {
  return (
    <div className="games-page">
      {/* ===== Extended Background Container ===== */}
      <div className="games-header-extended">
        {/* ===== Hero Section with Background Video ===== */}
        <div className="games-header">
          <div className="background-video-container">
            <video
              src="/video/latersection.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
          <div className="games-header-content reveal">
            <p>LATEST RELEASE</p>
            <h1>MAGE QUEST</h1>
            <Link
              href="https://store.steampowered.com/"
              className="play-button"
            >
              BUY NOW
            </Link>
          </div>
        </div>

        {/* ===== Games Section ===== */}
        <div className="games-list">
          <div className="game-types-container">
            <div className="game-types-header reveal">
              <h1>Discover our games</h1>
              <Link href="/media" className="game-types-link">
                SEE ALL GAMES
              </Link>
            </div>

            <div className="game-types-cards">
              {/* RPG Card */}
              <div className="game-type-card-wrapper">
                <Link href="/games/mage-quest" className="card-link">
                  <div className="game-type-card game-type-rpg">
                    <div className="game-type-overlay"></div>
                    <div className="game-type-content reveal">
                      <h2>Mage Quest</h2>
                      <p>Immersive story-driven experiences.</p>
                      <span className="button-link">
                        <span>LEARN MORE</span>
                        <Image
                          src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                          alt="Link Arrow"
                          width={15}
                          height={15}
                          className="card-arrow"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Shooter Card */}
              <div className="game-type-card-wrapper">
                <Link href="/games/starfleet" className="card-link">
                  <div className="game-type-card game-type-shooter">
                    <div className="game-type-overlay"></div>
                    <div className="game-type-content reveal">
                      <h2>Starfleet</h2>
                      <p>Fast-paced competitive gameplay.</p>
                      <span className="button-link">
                        <span>LEARN MORE</span>
                        <Image
                          src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                          alt="Link Arrow"
                          width={15}
                          height={15}
                          className="card-arrow"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Adventure Card */}
              <div className="game-type-card-wrapper">
                <Link href="/games/dungeon-runner" className="card-link">
                  <div className="game-type-card game-type-adventure">
                    <div className="game-type-overlay"></div>
                    <div className="game-type-content reveal">
                      <h2>Dungeon Runner</h2>
                      <p>Discover new worlds and challenges.</p>
                      <span className="button-link">
                        <span>LEARN MORE</span>
                        <Image
                          src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                          alt="Link Arrow"
                          width={15}
                          height={15}
                          className="card-arrow"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Promo Section ===== */}
      <div className="later-section">
        <div className="background-video-container">
          <video
            src="/video/latersection.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
        <div className="promo-card">
          <div className="promo-content reveal">
            <h2>Join the fight</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros elementum tristique.
            </p>
            <div className="promo-buttons">
              <Link
                href="https://store.steampowered.com/"
                className="promo-btn primary"
              >
                PLAY NOW
              </Link>
              <Link href="/media" className="promo-btn secondary">
                SEE MORE
                <Image
                  src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                  alt="Arrow"
                  width={15}
                  height={15}
                  className="button-arrow"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Blogs Section ===== */}
      <div className="blogs-section">
        <div className="game-types-header reveal">
          <h1>What&apos;s happening</h1>
          <Link href="/blog" className="game-types-link">
            SEE MORE
          </Link>
        </div>
        <div className="game-types-cards">
          {/* Blog Card 1 */}
          <div className="game-type-card-wrapper1">
            <Link
              href="/blog/how-to-improve-web-design-process"
              className="card-link"
            >
              <div className="game-type-card game-blog2">
                <div className="game-type-overlay"></div>
                <div className="game-type-content reveal">
                  <h2>How to improve Web Design Process</h2>
                  <p>
                    Repellat doloribus est. Culpa et autem placeat. Vero
                    architecto sit.
                  </p>
                  <span className="button-link">
                    <span>READ MORE</span>
                    <Image
                      src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                      alt="Link Arrow"
                      width={15}
                      height={15}
                      className="card-arrow"
                    />
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Blog Card 2 */}
          <div className="game-type-card-wrapper1">
            <Link href="/blog/7-ways-to-improve-website" className="card-link">
              <div className="game-type-card game-blog1">
                <div className="game-type-overlay"></div>
                <div className="game-type-content reveal">
                  <h2>7 Ways To Improve Website Usability</h2>
                  <p>
                    Sit nihil officia sunt et placeat tempore quae rem.
                    Distinctio velit at ut at odit nihil aut tempore.
                  </p>
                  <span className="button-link">
                    <span>READ MORE</span>
                    <Image
                      src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                      alt="Link Arrow"
                      width={15}
                      height={15}
                      className="card-arrow"
                    />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* ===== Newsletter Section ===== */}
      <div className="last-section">
        <div className="news-section reveal">
          <h2>SIGN UP TO THE</h2>
          <h1>Newsletter</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

          <form className="form reveal">
            <input
              className="contact-input"
              maxLength={256}
              name="email"
              placeholder="Your Email"
              type="email"
              id="email"
              required
            />
            <input type="submit" className="contact-submit" value="SIGN UP" />
          </form>
        </div>
      </div>
    </div>
  );
}
