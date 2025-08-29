import Image from "next/image";
import Link from "next/link";
import "./press.css";
export default function pressPage() {
  return (
    <div className="press-page reveal">
      <h1>Press</h1>
      <div className="press-posts">
        <div className="vertical-card-content">
          <Image
            src="/images/blog3.jpeg"
            alt="Vertical Card Image"
            width={180}
            height={180}
            className="vertical-image"
          />
          <div className="vertical-card-content-text reveal">
            <h2>7 Ways To Imporve Website Usability And Accessibility</h2>
            <p>TECHNOLOGY, PLAY, TOURNAMENT</p>
            <Link
              href="/blog/7-ways-to-improve-website"
              className="vertical-link"
            >
              <span>READ MORE</span>
              <Image
                src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                alt="Link Arrow"
                width={20}
                height={20}
                className="button-arrow"
              />
            </Link>
          </div>
        </div>
        <div className="vertical-card-content">
          <Image
            src="/images/blog4.jpeg"
            alt="Vertical Card Image"
            width={180}
            height={180}
            className="vertical-image"
          />
          <div className="vertical-card-content-text reveal">
            <h2>How to improve Web Design Process</h2>
            <p>GAME,TOURNAMENT</p>
            <Link
              href="/blog/how-to-improve-web-design-process"
              className="vertical-link"
            >
              <span>READ MORE</span>
              <Image
                src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                alt="Link Arrow"
                width={20}
                height={20}
                className="button-arrow"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
