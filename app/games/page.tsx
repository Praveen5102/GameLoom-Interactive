"use client";

import MuxPlayer from "@mux/mux-player-react";
import "./games.css";
import Link from "next/link";
import Image from "next/image";

export default function GamesPage() {
  return (
    <div className="games-page">
      {/* ===== Hero Section with Background Video ===== */}
      <div className="games-header">
        <MuxPlayer
          className="bg-video"
          playbackId="Nvskf5gTwUxBKLqubH9xoWoAyJ9LsK01aVp2RO6eDS3g"
          autoPlay="muted"
          muted
          loop
          playsInline
          streamType="on-demand"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: -1,
            objectFit: "cover",
          }}
          metadata={{
            video_id: "video-id-54321",
            video_title: "Test video title",
            viewer_user_id: "user-id-007",
          }}
        />

        <div className="games-header-content">
          <p>LATEST RELEASE</p>
          <h1>MAGE QUEST</h1>
          <Link href="https://store.steampowered.com/" className="play-button">
            BUY NOW
          </Link>
        </div>
      </div>

      {/* ===== Games Section ===== */}
      <div className="games-list">
        <div className="game-types-container">
          <div className="game-types-header">
            <h1>Discover our games</h1>
            <Link href="/media" className="game-types-link">
              SEE ALL GAMES
            </Link>
          </div>

          <div className="game-types-cards">
            {/* RPG Card */}
            <div className="game-type-card-wrapper">
              <div className="game-type-card game-type-rpg">
                <div className="game-type-overlay"></div>
                <div className="game-type-content">
                  <h2>Mage Quest</h2>
                  <p>Immersive story-driven experiences.</p>
                  <Link href="/games/mage-quest" className="game-type-button">
                    SEE MORE
                    <Image
                      src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                      alt="Explore RPG"
                      width={20}
                      height={20}
                      className="game-type-button-arrow"
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* Shooter Card */}
            <div className="game-type-card-wrapper">
              <div className="game-type-card game-type-shooter">
                <div className="game-type-overlay"></div>
                <div className="game-type-content">
                  <h2>Starfleet</h2>
                  <p>Fast-paced competitive gameplay.</p>
                  <Link href="/games/starfleet" className="game-type-button">
                    SEE MORE
                    <Image
                      src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                      alt="Explore Shooter"
                      width={20}
                      height={20}
                      className="game-type-button-arrow"
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* Adventure Card */}
            <div className="game-type-card-wrapper">
              <div className="game-type-card game-type-adventure">
                <div className="game-type-overlay"></div>
                <div className="game-type-content">
                  <h2>Dungeon Runner</h2>
                  <p>Discover new worlds and challenges.</p>
                  <Link
                    href="/games/dungeon-runner"
                    className="game-type-button"
                  >
                    SEE MORE
                    <Image
                      src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                      alt="Explore Adventure"
                      width={20}
                      height={20}
                      className="game-type-button-arrow"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Promo Section ===== */}
      <div className="later-section">
        <div className="promo-card">
          <div className="promo-content">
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
                  width={20}
                  height={20}
                  className="button-arrow"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Blogs Section ===== */}
      <div className="blogs-section">
        <div className="game-types-header">
          <h1>What&apos;s happening</h1>
          <Link href="/blog" className="game-types-link">
            SEE MORE
          </Link>
        </div>
        <div className="game-types-cards">
          {/* RPG Card */}
          <div className="game-type-card-wrapper1">
            <div className="game-type-card game-blog2">
              <div className="game-type-overlay"></div>
              <div className="game-type-content">
                <h2>How to improve Web Design Process</h2>
                <p>
                  Repellat doloribus est. Culpa et autem placeat. Vero
                  architecto sit.
                </p>
                <Link href="/games/rpg" className="game-type-button">
                  READ MORE
                  <Image
                    src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                    alt="Explore RPG"
                    width={20}
                    height={20}
                    className="game-type-button-arrow"
                  />
                </Link>
              </div>
            </div>
          </div>
          <div className="game-type-card-wrapper1">
            <div className="game-type-card game-blog1">
              <div className="game-type-overlay"></div>
              <div className="game-type-content">
                <h2>7 Ways To Improve Website Usability And Accessibility</h2>
                <p>
                  Sit nihil officia sunt et placeat tempore quae rem. Distinctio
                  velit at ut at odit nihil aut tempore
                </p>
                <Link href="/games/rpg" className="game-type-button">
                  READ MORE
                  <Image
                    src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                    alt="Explore RPG"
                    width={20}
                    height={20}
                    className="game-type-button-arrow"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Newsletter Section ===== */}
      <div className="last-section">
        <div className="news-section">
          <h2>SIGN UP TO THE</h2>
          <h1>Newsletter</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

          <form className="form">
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
