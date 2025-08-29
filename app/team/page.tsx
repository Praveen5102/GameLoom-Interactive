import Link from "next/link";
import "./team.css";

export default function Team() {
  return (
    <div className="team-page">
      {/* Header Section */}
      <section className="team-header">
        <div className="team-header-content reveal">
          <h1 className="team-title ">Meet the team</h1>
          <Link href="/" className="team-cta">
            JOIN THE TEAM
          </Link>
        </div>
        {/* Team Cards */}
        <section className="team-grid">
          <div className="member-card ">
            <div className="member-bg bg1">
              <div className="member-overlay"></div>
              <div className="member-info reveal">
                <h2>John Smith</h2>
                <p>Customer Service</p>
              </div>
            </div>
          </div>

          <div className="member-card">
            <div className="member-bg bg2">
              <div className="member-overlay"></div>
              <div className="member-info reveal">
                <h2>John Doe</h2>
                <p>Other architect right. For those who will be with him.</p>
              </div>
            </div>
          </div>

          <div className="member-card">
            <div className="member-bg bg3">
              <div className="member-overlay"></div>
              <div className="member-info reveal">
                <h2>Manuela Marguardt</h2>
                <p>The consequences of pain and pain in pain-free.</p>
              </div>
            </div>
          </div>

          <div className="member-card">
            <div className="member-bg bg4">
              <div className="member-overlay"></div>
              <div className="member-info reveal">
                <h2>Alek Kertzmann</h2>
                <p>
                  They are pleasure to achieve pleasure to be pleasure. Error
                  This result.
                </p>
              </div>
            </div>
          </div>

          <div className="member-card">
            <div className="member-bg bg5">
              <div className="member-overlay"></div>
              <div className="member-info reveal">
                <h2>Ramund Smitham</h2>
                <p>
                  And the times of the body, the pain of life, are loosed. Or
                  who is running away.
                </p>
              </div>
            </div>
          </div>

          <div className="member-card">
            <div className="member-bg bg6">
              <div className="member-overlay"></div>
              <div className="member-info reveal">
                <h2>Irma Mraz</h2>
                <p>
                  I will explain it. And, or something of all the happy to
                  obtain, and repelled them.
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Careers Section */}
      <section className="careers-block">
        <div className="careers-content reveal">
          <h1>Join the family</h1>
          <p>The customer is very important, the customer will be followed</p>
          <Link href="/job-post" className="careers-link">
            CAREERS
          </Link>
        </div>
      </section>
    </div>
  );
}
