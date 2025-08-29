import "../styles/event-post.css";
import Link from "next/link";

export default function GlobalTournamentPage() {
  return (
    <div className="event-wrapper">
      <div
        className="event-hero"
        style={{ backgroundImage: 'url("/images/eventbackground2.jpeg")' }}
      >
        <div className="event-info reveal">
          <p>May 18, 2021</p>
          <h1>Global Open Tournament</h1>
          <div className="event-buttons">
            <Link href="/aut/sign-up" className="event-btn-primary">
              SIGN UP
            </Link>
            <Link href="/" className="event-btn-secondary">
              ADD TO CALENDAR
            </Link>
          </div>
        </div>
      </div>
      <div className="event-details reveal">
        <h1>About the Event</h1>
        <p>
          The Global Open Tournament gathers competitive players from around the
          world in a battle for glory and recognition. Featuring multiple game
          categories and international participation, it is the ultimate stage
          for esports excellence.
        </p>
      </div>
    </div>
  );
}
