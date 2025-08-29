import "../styles/event-post.css";
import Link from "next/link";

export default function MageQuestPage() {
  return (
    <div className="event-wrapper">
      <div
        className="event-hero"
        style={{ backgroundImage: 'url("/images/eventbackground3.jpeg")' }}
      >
        <div className="event-info reveal">
          <p>February 22, 2021</p>
          <h1>Mage Quest Tournament</h1>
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
          Step into the mystical world of Mage Quest in this thrilling
          tournament where strategy, skill, and magic collide. Players face off
          in epic duels, mastering powerful spells and unlocking legendary
          abilities to claim the title of Archmage.
        </p>
      </div>
    </div>
  );
}
