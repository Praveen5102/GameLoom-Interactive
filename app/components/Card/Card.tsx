"use client";

import "./Card.css";
import Image from "next/image";
import { useTheme } from "../../context/ThemeContext";

export default function Card() {
  const { theme, toggleTheme } = useTheme(); // ✅ use global theme context

  const previews = [
    {
      title: "Dark Version",
      logo: "/images/noname.png",
      previewImg: "/images/Dark Preview-p-800.jpeg",
      mode: "dark", // ✅ force dark theme
    },
    {
      title: "Light Version",
      logo: "/images/noname.png",
      previewImg: "/images/Light Preview-p-800.jpeg",
      mode: "light", // ✅ force light theme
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

              {/* Both Buttons show EXPLORE but control theme */}
              <a
                href="/home"
                className="white-button"
                onClick={(e) => {
                  e.preventDefault();
                  // ✅ force specific theme instead of toggling
                  if (theme !== preview.mode) {
                    toggleTheme();
                  }
                }}
              >
                EXPLORE
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
