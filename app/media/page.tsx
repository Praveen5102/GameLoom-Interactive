import Link from "next/link";
import Image from "next/image";
import "./TrailerSection.css";

export default function TrailerSection() {
  return (
    <section className="trailer-section reveal">
      {/* Top Single Trailer */}
      <div className="trailer-top reveal">
        <Link
          href="https://www.youtube.com/watch?v=BO8lX3hDU30"
          target="_blank"
          rel="noopener noreferrer"
          className="trailer-card"
        >
          <Image
            src="/images/play-button.png"
            alt="Play"
            className="play-button1"
            width={90}
            height={90}
          />
          <div className="trailer-tag reveal">Trailer</div>
          <h2 className="trailer-title reveal">Mage Quest</h2>
        </Link>
      </div>

      {/* Next Row (two trailers side by side) */}
      <div className="trailer-row">
        <Link
          href="https://www.youtube.com/watch?v=nfjWANrhl5g"
          target="_blank"
          rel="noopener noreferrer"
          className="trailer-card"
        >
          <Image
            src="/images/play-button.png"
            alt="Play"
            className="play-button1"
            width={90}
            height={90}
          />
          <div className="trailer-tag reveal">Trailer</div>
          <h2 className="trailer-title reveal">Dungeon Runner</h2>
        </Link>

        <Link
          href="https://www.youtube.com/watch?v=hpB_DqlDzwo"
          target="_blank"
          rel="noopener noreferrer"
          className="trailer-card"
        >
          <Image
            src="/images/play-button.png"
            alt="Play"
            className="play-button1"
            width={90}
            height={90}
          />
          <div className="trailer-tag reveal">Trailer</div>
          <h2 className="trailer-title reveal">Mobile Play</h2>
        </Link>
      </div>

      {/* Another row example */}
      <div className="trailer-row">
        <Link
          href="https://www.youtube.com/watch?v=xyYz8uo87I8"
          target="_blank"
          rel="noopener noreferrer"
          className="trailer-card"
        >
          <Image
            src="/images/play-button.png"
            alt="Play"
            className="play-button1"
            width={90}
            height={90}
          />
          <div className="trailer-tag reveal">Trailer</div>
          <h2 className="trailer-title reveal">Mobile Play</h2>
        </Link>

        <Link
          href="https://www.youtube.com/watch?v=g7SUenNZOoI"
          target="_blank"
          rel="noopener noreferrer"
          className="trailer-card"
        >
          <Image
            src="/images/play-button.png"
            alt="Play"
            className="play-button1"
            width={90}
            height={90}
          />
          <div className="trailer-tag reveal">Trailer</div>
          <h2 className="trailer-title reveal">Dungeon Runner</h2>
        </Link>
      </div>
    </section>
  );
}
