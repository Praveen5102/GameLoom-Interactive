import "./about.css";
import Link from "next/link";
import Image from "next/image"; // Importing the CSS file for the About page
export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-container">
        <div className="text-container reveal">
          <h1>About us</h1>
        </div>
      </div>
      <div className="about-content reveal">
        <h2>OUR PHILOSOPHY</h2>
        <h1>Craft fun</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          varius enim in eros elementum tristique. Duis cursus, mi quis viverra
          ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.
          Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc
          ut sem vitae risus tristique posuere.
        </p>
      </div>
      <section className="values-block">
        <div className="values-content">
          <h1 className="values-title reveal">Our Values</h1>

          <div className="values-grid">
            {/* Card 1 */}
            <div className="value-card card1">
              <Image
                src="/images/about1.svg"
                alt="Play with the team"
                width={146}
                height={97}
                className="value-icon"
              />
              <div className="text-content reveal">
                <h2>Play with the team</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="value-card card2">
              <Image
                src="/images/about2.svg"
                alt="Play Games"
                width={146}
                height={97}
                className="value-icon"
              />
              <div className="text-content reveal">
                <h2>Play Games</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="value-card card3">
              <Image
                src="/images/about3.svg"
                alt="Be Curious"
                width={146}
                height={97}
                className="value-icon"
              />
              <div className="text-content reveal">
                <h2>Be Curious</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="careers-block">
        <div className="careers-content reveal">
          <h1>Join the family</h1>
          <p>The customer is very important, the customer will be followed</p>
          <Link href="/careers" className="careers-link">
            CAREERS
          </Link>
        </div>
      </section>
    </div>
  );
}
