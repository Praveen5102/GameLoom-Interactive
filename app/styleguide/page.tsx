import "./styleguide.css";

export default function StyleguidePage() {
  return (
    <div className="styleguide-page">
      <div className="style-guide">
        <h1>Style Guide</h1>

        {/* ===== Colours Section ===== */}
        <div className="colour-codes">
          <h2>Colours</h2>
          <div className="colour-grid">
            <div className="colour-item">
              <div className="colour-box dark-text"></div>
              <p>Dark Text Colour</p>
            </div>
            <div className="colour-item">
              <div className="colour-box paragraph-text"></div>
              <p>Paragraph Text Colour</p>
            </div>
            <div className="colour-item">
              <div className="colour-box light-text"></div>
              <p>Light Text Colour</p>
            </div>
            <div className="colour-item">
              <div className="colour-box purple"></div>
              <p>Purple</p>
            </div>
            <div className="colour-item">
              <div className="colour-box medium-purple"></div>
              <p>Medium Purple</p>
            </div>
            <div className="colour-item">
              <div className="colour-box washed-purple"></div>
              <p>Washed Purple</p>
            </div>
            <div className="colour-item">
              <div className="colour-box pale-purple"></div>
              <p>Pale Purple</p>
            </div>
            <div className="colour-item">
              <div className="colour-box white"></div>
              <p>White</p>
            </div>
            <div className="colour-item">
              <div className="colour-box background"></div>
              <p>Background Colour</p>
            </div>
            <div className="colour-item">
              <div className="colour-box dark-background"></div>
              <p>Dark Background Colour</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
