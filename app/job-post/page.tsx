import Link from "next/link";
import Image from "next/image";
import "./job.css";
export default function JobsPage() {
  return (
    <div className="jobs-page reveal">
      <h1>Jobs</h1>
      <div className="job-posts reveal">
        <h2>Game Designer</h2>
        <p>GAME DESIGN, STARFLEET</p>
        <Link href="/job-post/game-designer" className="read-more-link">
          <span className="vertical-link">READ MORE</span>
          <Image
            src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
            alt="Link Arrow"
            width={15}
            height={15}
            className="button-arrow"
          />
        </Link>
      </div>
      <div className="job-posts reveal">
        <h2>Art Lead</h2>
        <p>ART, MAGE QUEST</p>
        <Link href="/job-post/game-designer">
          <span className="vertical-link">READ MORE</span>
          <Image
            src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
            alt="Link Arrow"
            width={15}
            height={15}
            className="button-arrow"
          />
        </Link>
      </div>
      <div className="job-posts reveal">
        <h2>Game Designer</h2>
        <p>GAME DESIGN, STARFLEET</p>
        <Link href="/job-post/game-designer">
          <span className="vertical-link">READ MORE</span>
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
  );
}
