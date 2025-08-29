import "../styles/event-post.css";
import Link from "next/link";

export default function E3Page() {
  return (
    <div className="event-wrapper">
      <div
        className="event-hero"
        style={{ backgroundImage: 'url("/images/eventsbackground.jpeg")' }}
      >
        <div className="event-info reveal">
          <p>May 19, 2021</p>
          <h1>E3 Expo</h1>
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
          The E3 Expo is the world’s premier gaming event, bringing together
          developers, publishers, and gamers to showcase the future of
          interactive entertainment. From blockbuster announcements to indie
          breakthroughs, E3 is where gaming’s biggest moments happen.
        </p>
      </div>
    </div>
  );
}
