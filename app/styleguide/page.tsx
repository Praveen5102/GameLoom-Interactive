import "./styleguide.css";
import Link from "next/link";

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

        {/* ===== Typography Section ===== */}
        <div className="dark-style-guide-section">
          <div className="container">
            <div className="style-guide-wrapper">
              <div className="style-guide-header">
                <h2>Typography</h2>
              </div>
              <div className="style-guide-content">
                <div className="style-guide-row margin-15">
                  <h1>Heading 1</h1>
                </div>
                <div className="style-guide-row margin-15">
                  <h1 className="h1-small">H1 Small</h1>
                </div>
                <div className="style-guide-row margin-15">
                  <h2>Heading 2</h2>
                </div>
                <div className="style-guide-row margin-15">
                  <h2 className="h2-large">H2 Large</h2>
                </div>
                <div className="style-guide-row margin-15">
                  <h2 className="h2-small">H2 Small</h2>
                </div>
                <div className="style-guide-row margin-15">
                  <h3>Heading 3</h3>
                </div>
                <div className="style-guide-row margin-15">
                  <h3 className="h3-medium">H3 Medium</h3>
                </div>
                <div className="style-guide-row margin-15">
                  <h3 className="h3-small">H3 Small</h3>
                </div>
                <div className="style-guide-row margin-15">
                  <h4>Heading 4</h4>
                </div>
                <div className="style-guide-row margin-15">
                  <h5>Heading 5</h5>
                </div>
                <div className="style-guide-row margin-15">
                  <a href="#">Text Link</a>
                </div>
                <div className="style-guide-row margin-15">
                  <p>Paragraph Text</p>
                </div>
                <div className="style-guide-row margin-15">
                  <p className="uppercase-paragraph">Paragraph Text</p>
                </div>
                <div className="style-guide-row1 margin-15">
                  <ul>
                    <li>Unordered List Item</li>
                  </ul>
                  <ol>
                    <li>Ordered List Item</li>
                  </ol>
                </div>
                <div className="style-guide-row">
                  <div className="style-guide-content-item">
                    <div className="tag">
                      <div>TAG</div>
                    </div>
                  </div>
                </div>
                <div className="style-guide-row">
                  <div className="w-richtext">
                    <h1>Rich Text Block</h1>
                    <h2>Heading 2 in Rich Text Block</h2>
                    <h3>Heading 3 in Rich Text Block</h3>
                    <h4>Heading 4 in Rich Text Block</h4>
                    <h5>Heading 5 in Rich Text Block</h5>
                    <h6>Heading 6 in Rich Text Block</h6>
                    <p>Rich Text Paragraph</p>
                    <blockquote>A Block Quote Text</blockquote>
                    <p>
                      <a href="http://google.com/">Rich Text Link</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Buttons and Links Section - NEW STRUCTURE ===== */}
        <div className="style-guide-section">
          <div className="container">
            <div className="style-guide-wrapper">
              <div className="style-guide-header">
                <h2>Buttons and Links</h2>
              </div>

              <div className="style-guide-content">
                {/* Row 1 */}
                <div className="style-guide-row">
                  <div className="style-guide-content-item">
                    <a href="#" className="primary-button">
                      Button
                    </a>
                  </div>
                  <div className="style-guide-content-item">
                    <a href="#" className="light-button">
                      Pale Button
                    </a>
                  </div>
                  <div className="style-guide-content-item">
                    <a href="#" className="dark-button">
                      Dark Button
                    </a>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="style-guide-row">
                  <div className="style-guide-content-item">
                    <a href="#" className="primary-button icon-button">
                      <img
                        src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a27d15148f66a92c8a059_Apple%20Icon.svg"
                        alt="Apple"
                        className="button-icon"
                      />
                      App Store
                    </a>
                  </div>
                  <div className="style-guide-content-item">
                    <a href="#" className="primary-button icon-button">
                      <img
                        src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a27d15148f63ac6c8a058_Play%20Icon.svg"
                        alt="Play Store"
                        className="button-icon"
                      />
                      Play Store
                    </a>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="style-guide-row">
                  <a href="#" className="dark-text-button">
                    Dark Text Button
                    <img
                      src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/6021004d35ee5c4085c86598_dark%20arrow.svg"
                      alt="Arrow"
                      className="button-arrow"
                    />
                  </a>
                </div>

                {/* Row 4 */}
                <div className="style-guide-row">
                  <div className="style-guide-content-item">
                    <a href="#" className="link-button">
                      Link Button
                    </a>
                  </div>
                  <div className="style-guide-content-item">
                    <a href="#">Text Link</a>
                  </div>
                </div>

                {/* Row 5 */}
                <div className="style-guide-row">
                  <div className="style-guide-content-item">
                    <a href="#" className="link-button">
                      Link Button
                    </a>
                  </div>
                  <div className="style-guide-content-item">
                    <a href="#">Text Link</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="style-guide-section">
          <div className="container">
            <div className="style-guide-wrapper">
              <div className="style-guide-header">
                <h2>Form Items</h2>
              </div>

              <div className="style-guide-content">
                {/* Row 1 */}
                <div className="style-guide-row">
                  <div className="style-guide-content-item">
                    <form>
                      <label htmlFor="name" className="field-label">
                        Form Field
                      </label>
                      <input
                        type="text"
                        id="name"
                        placeholder="Text Input Form Field"
                        className="light-form-field"
                      />
                      <input
                        type="text"
                        id="name-2"
                        placeholder="Text Input Form Field"
                        className="dark-form-field"
                      />
                    </form>
                  </div>

                  <div className="style-guide-content-item">
                    <form>
                      <label htmlFor="textarea1" className="field-label">
                        Textarea Field
                      </label>
                      <textarea
                        id="textarea1"
                        placeholder="Textarea"
                        className="textarea-field"
                      ></textarea>
                    </form>
                  </div>

                  <div className="style-guide-content-item">
                    <form>
                      <label htmlFor="textarea2" className="field-label">
                        Textarea Field
                      </label>
                      <textarea
                        id="textarea2"
                        placeholder="Textarea"
                        className="dark-textarea-field"
                      ></textarea>
                    </form>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="style-guide-row">
                  <div className="style-guide-content-item">
                    <form>
                      <label className="checkbox-field">
                        <input type="checkbox" />
                        <span>Checkbox Field</span>
                      </label>

                      <label className="radio-button-field">
                        <input type="radio" name="radio" />
                        <span>Radio Button Field</span>
                      </label>
                    </form>
                  </div>

                  <div className="style-guide-content-item">
                    <form>
                      <select className="select-field">
                        <option value="">Select one...</option>
                        <option value="First">First Choice</option>
                        <option value="Second">Second Choice</option>
                        <option value="Third">Third Choice</option>
                      </select>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="style-guide-section">
          <div className="container">
            <div className="style-guide-wrapper">
              <div className="style-guide-header">
                <h2>Content Box</h2>
              </div>

              <div className="style-guide-content">
                {/* Small Box */}
                <div className="style-guide-row">
                  <div className="content-box small">
                    <img
                      src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/60238205430905cd90d970cb_teamdark.svg"
                      alt="team icon"
                      className="icon"
                    />
                    <h4>Content Box Small (Max Width 460px)</h4>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Suspendisse varius enim in eros elementum tristique. Duis
                      cursus, mi quis viverra ornare, eros dolor interdum nulla,
                      ut commodo diam libero vitae erat. Aenean faucibus nibh et
                      justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae
                      risus tristique posuere.
                    </p>
                  </div>
                </div>

                {/* Default Box */}
                <div className="style-guide-row">
                  <div className="content-box">
                    <img
                      src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/602382058684020900d471d1_curiousdark.svg"
                      alt="curious icon"
                      className="icon"
                    />
                    <h4>Content Box Default (Max Width 630px)</h4>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Suspendisse varius enim in eros elementum tristique. Duis
                      cursus, mi quis viverra ornare, eros dolor interdum nulla,
                      ut commodo diam libero vitae erat. Aenean faucibus nibh et
                      justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae
                      risus tristique posuere.
                    </p>
                  </div>
                </div>

                {/* Large Box */}
                <div className="style-guide-row">
                  <div className="content-box large">
                    <img
                      src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/60238205b46a67870c55c385_gamesdark.svg"
                      alt="games icon"
                      className="icon"
                    />
                    <h4>Content Box Large (Max Width 800px)</h4>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Suspendisse varius enim in eros elementum tristique. Duis
                      cursus, mi quis viverra ornare, eros dolor interdum nulla,
                      ut commodo diam libero vitae erat. Aenean faucibus nibh et
                      justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae
                      risus tristique posuere.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
