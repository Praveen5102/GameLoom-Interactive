import Link from "next/link";
import Image from "next/image";
import "../styles/game-post.css";
export default function dungeon() {
  return (
    <div className="game">
      <div
        className="game-hero"
        style={{
          backgroundImage: 'url("/images/loginbackground.jpeg")',
        }}
      >
        <div className="game-info">
          <p>Lorem ipsum dolor sit amet, consec tetur adipiscing elit.</p>
          <h1>Dungeon Runner</h1>
          <div className="game-buttons">
            <Link href="https://store.steampowered.com/" className="game-btn1">
              BUY NOW
            </Link>
            <Link href="www.youtube.com" className="game-btn2">
              <Image
                src="/images/play-button.png"
                alt="play-button"
                width={20}
                height={20}
                className="play-btn"
              />
              <span>WATCH GAMEPLAY</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="game-available">
        <h3>AVAILABLE ON</h3>
        <div className="available-list">
          <Image
            src="/images/PlayStation.svg"
            alt="platform-icon"
            width={50}
            height={50}
            className="platform-icon"
          />
          <Image
            src="/images/Xbox.svg"
            alt="platform-icon"
            width={50}
            height={50}
            className="platform-icon"
          />
          <Image
            src="/images/Switch.svg"
            alt="platform-icon"
            width={50}
            height={50}
            className="platform-icon"
          />
        </div>
      </div>
      <div className="game-content">
        <div className="content-box">
          <h2>Defeat intimidating bosses</h2>
          <p>Lorem ipsum dolor sit amet,consec tetur adipiscing elit.</p>
        </div>
        <div className="content-box">
          <h2>An open always-generating world to explore</h2>
          <p>Lorem ipsum dolor sit amet,consec tetur adipiscing elit.</p>
        </div>
        <div className="content-box">
          <h2>Play alongside others</h2>
          <p>Lorem ipsum dolor sit amet,consec tetur adipiscing elit.</p>
        </div>
      </div>
      <div className="reviews-section">
        {/* Section Title */}
        <h2 className="reviews-title">WHAT THEY SAY</h2>

        {/* Metacritic Highlight */}
        <div className="metacritic-highlight">
          <span className="score">78</span>
          <Image
            src="/images/Metacritics Logo.png" // 🔄 replace with actual logo path
            alt="Metacritic"
            width={220}
            height={70}
            className="platform-icon"
          />
        </div>

        {/* Reviews Grid */}
        <div className="reviews-grid">
          <div className="review-card">
            <div className="review-header">
              <span className="score-box">86</span>
              <h3>The Games Machine</h3>
            </div>
            <p>
              “Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros elementum tristique...”
            </p>
            <span className="review-date">February 12, 2021</span>
          </div>

          <div className="review-card">
            <div className="review-header">
              <span className="score-box">90</span>
              <h3>RPG Crew</h3>
            </div>
            <p>
              “Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros elementum tristique...”
            </p>
            <span className="review-date">December 15, 2020</span>
          </div>
        </div>

        {/* More Reviews Link */}
        <Link href="https://www.metacritic.com/" className="more-reviews">
          <span>MORE REVIEWS</span>{" "}
          <Image
            src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
            alt="Link Arrow"
            width={20}
            height={20}
            className="button-arrow"
          />
        </Link>
      </div>
      <section className="all-games">
        <div className="all-games-content">
          <h1>See more games</h1>
          <p>The customer is very important, the customer will be followed</p>
          <Link href="/games" className="games-link">
            SEE ALL GAMES
          </Link>
        </div>
      </section>
    </div>
  );
}
