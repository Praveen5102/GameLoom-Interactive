import "./Card.css";
import Link from "next/link";
import Image from "next/image";

export default function Card() {
  const previews = [
    {
      title: "Dark Version",
      logo: "/images/noname.png",
      previewImg: "/images/Dark Preview-p-800.jpeg",
      href: "/home", // ✅ unique route
    },
    {
      title: "Light Version",
      logo: "/images/noname.png",
      previewImg: "/images/Light Preview-p-800.jpeg",
      href: "/light-home", // ✅ unique route
    },
  ];

  return (
    <section className="preview-section">
      <div className="preview-inner-wrapper">
        {previews.map((preview, i) => (
          <div className="preview-container" key={i}>
            <div
              className={i === 0 ? "dark-colour-card" : "primary-colour-card"}
            >
              {/* Logo */}
              <Image
                src={preview.logo}
                alt="Logo"
                width={160}
                height={60}
                className="utility-logo"
              />

              {/* Title */}
              <h2>{preview.title}</h2>

              {/* Preview Image */}
              <div className="preview-wrapper">
                <Image
                  src={preview.previewImg}
                  alt={`${preview.title} Preview`}
                  width={600}
                  height={350}
                  className="preview-image"
                />
              </div>

              {/* Explore Button */}
              <Link href={preview.href} className="white-button">
                EXPLORE
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
