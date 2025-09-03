import "./home.css";
import Link from "next/link";
import Image from "next/image";
export default function Homepage() {
  return (
    <div className="homepage">
      <div className="main-blog">
        <div className="main-content reveal">
          <h1>How we designed an open world for our game</h1>
          <p>Eveniet quis eum magnam non in.</p>
          <Link href="/blog/10-web-design-blogs-you-cant-miss">
            <span>SEE MORE</span>
            <Image
              src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
              alt="Link Arrow"
              width={15}
              height={15}
              className="dual-button-arrow"
            />
          </Link>
        </div>
      </div>
      <div className="dual-cards-wrapper">
        {/* Card 1 */}
        <div className="dual-card-container">
          <div className="dual-card dual-card1">
            <div className="dual-overlay"></div>
            <div className="dual-card-content reveal">
              <h2>Patch 2.3 for game</h2>
              <p>GAME, PATCHES</p>
              <Link href="/blog/patch-2.3" className="dual-button-link">
                <span>READ MORE</span>
                <Image
                  src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                  alt="Link Arrow"
                  width={15}
                  height={15}
                  className="dual-button-arrow"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="dual-card-container">
          <div className="dual-card dual-card2">
            <div className="dual-overlay"></div>
            <div className="dual-card-content reveal">
              <h2>Designers Who Changed the Web</h2>
              <p>GAME, TOURNAMENT</p>
              <Link
                href="/blog/designers-who-changed-the-web"
                className="dual-button-link"
              >
                <span>READ MORE</span>
                <Image
                  src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                  alt="Link Arrow"
                  width={15}
                  height={15}
                  className="dual-button-arrow"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="home-newsletter">
        <div className="home-news-content reveal">
          <h3>SIGN UP TO THE</h3>
          <h1>Newsletter</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <input
            type="email"
            placeholder="Enter your email"
            className="newsletter-input"
          />
          <button className="newsletter-button">SIGN UP</button>
        </div>
      </div>
      <div className="join-fight">
        <div className="fight-content reveal">
          <h1>Join the fight</h1>
          <p>
            Lorem ipsum dolor sit amet, consec tetur adipiscing elit.
            Suspesdisse varius enim in eros elementum tristique.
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
      <div className="home-finalsection">
        <div className="finalsection-content reveal">
          <h1>
            &#8220;We spend up to 230 hours designing just one character...
            &#8221;
          </h1>
          <p>
            Lorem ipsum dolor sit amet, consec tetur adipiscinging elit.
            Suspendise varius enim in eros elementum trisitique.
          </p>
          <Link href="/media">
            <span>SEE MORE</span>{" "}
            <Image
              src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
              alt="Link Arrow"
              width={15}
              height={15}
              className="button-arrow"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
