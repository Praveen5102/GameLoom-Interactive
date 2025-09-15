import "./events.css";
import Link from "next/link";
import Image from "next/image";

export default function EventsPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="utility-image-container">
        <div className="container ">
          <div className="container-text reveal">
            <h1>Events</h1>
            <p>The customer is very important, the customer will be followed</p>
          </div>
        </div>
      </div>

      {/* Coming Up Section */}
      <div className="image-container">
        <div className="text-container reveal">
          <h1>Coming up</h1>
          <Link href="/press" className="event">
            WATCH PAST EVENTS
          </Link>
        </div>

        {/* Cards Wrapper */}
        <div className="cards-wrapper">
          {/* Card 1 */}
          <div className="card-container">
            <Link href="/events/e3" className="card-link">
              <div className="card card1">
                <div className="overlay"></div>
                <div className="card-content reveal">
                  <h2>E3</h2>
                  <p>5.19.2021</p>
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
          {/* Card 2 */}
          <div className="card-container">
            <Link href="/events/global-open-tournament" className="card-link">
              <div className="card card2">
                <div className="overlay"></div>
                <div className="card-content reveal">
                  <h2>Global Open Tournament</h2>
                  <p>3.18.2021</p>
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

          {/* Card 3 */}
          <div className="card-container">
            <Link href="/events/mage-quest-tournament" className="card-link">
              <div className="card card3">
                <div className="overlay"></div>
                <div className="card-content reveal">
                  <h2>Mage Quest Tournament</h2>
                  <p>2.22.2021</p>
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
      <div className="newsletter">
        <div className="newsletter-content reveal">
          <p>NEWSLETTER</p>
          <h2>Stay on top of upcoming events</h2>
          <form className="form1">
            <input
              type="email"
              placeholder="Enter your email"
              className="newsletter-input"
            />
            <button className="newsletter-button">SIGN UP</button>
          </form>
        </div>
      </div>
    </>
  );
}
