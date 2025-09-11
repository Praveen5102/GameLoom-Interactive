import Link from "next/link";
import Image from "next/image";
import "./blog.css";

export default function Blog() {
  return (
    <div className="blog-container ">
      <h1>Blog</h1>

      <Link
        href="/blog/10-web-design-blogs-you-cant-miss"
        className="blog-card-link"
      >
        <div className="blog-title">
          <div className="blog_content reveal">
            <h1>How we designed an open world for our game</h1>
            <p>GAME, PLACES</p>
            <div className="blog-link-button">
              <span>LEARN MORE</span>
              <Image
                src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                alt="Link Arrow"
                width={15}
                height={15}
                className="card-arrow"
              />
            </div>
          </div>
        </div>
      </Link>

      <div className="cards-wrapper">
        {/* Card 1 */}
        <div className="card-container">
          <Link href="/blog/patch-2.3" className="card-link">
            <div className="card card1">
              <div className="overlay"></div>
              <div className="card-content reveal">
                <h2>Patch 2.3 for game</h2>
                <p>GAME, PATCHES</p>
                <span className="button-link">
                  <span>READ MORE</span>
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
          <Link
            href="/blog/designers-who-changed-the-web"
            className="card-link"
          >
            <div className="card card2">
              <div className="overlay"></div>
              <div className="card-content reveal">
                <h2>Designers Who Changed the Web</h2>
                <p>GAME, TOURNAMENT</p>
                <span className="button-link">
                  <span>READ MORE</span>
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

      <div className="vertical-card">
        <div className="vertical-card-content">
          <Image
            src="/images/blog3.jpeg"
            alt="Vertical Card Image"
            width={180}
            height={180}
            className="vertical-image"
          />
          <div className="vertical-card-content-text reveal">
            <h2>7 Ways To Improve Website Usability And Accessibility</h2>
            <p>TECHNOLOGY, PLAY, TOURNAMENT</p>
            <Link
              href="/blog/7-ways-to-improve-website"
              className="vertical-link"
            >
              <span>READ MORE</span>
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
                width={15}
                height={15}
                className="button-arrow"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
