import "./background-video.css";

export default function BackgroundVideo() {
  return (
    <div className="background-video-container">
      <video src="/video/latersection.mp4" autoPlay loop muted playsInline />
    </div>
  );
}
