import "./contacts.css";

export default function ContactPage() {
  return (
    <div className="contact-wrapper">
      <div className="contact-container">
        <div className="contact-box">
          <div className="contact-card reveal">
            <h1>Contact</h1>

            <div className="contact-form-block">
              <form id="contact-form" className="contact-form">
                <div className="contact-form-row">
                  <div className="contact-form-cell">
                    <input
                      className="contact-input"
                      maxLength={256}
                      name="name"
                      placeholder="Name"
                      type="text"
                      id="name"
                      required
                    />
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-form-cell">
                    <input
                      className="contact-input"
                      maxLength={256}
                      name="email"
                      placeholder="Email"
                      type="email"
                      id="email"
                      required
                    />
                  </div>
                </div>

                <div className="contact-form-row">
                  <div className="contact-form-cell">
                    <textarea
                      className="contact-textarea"
                      name="message"
                      placeholder="Message"
                      id="message"
                      rows={5}
                      required
                    ></textarea>
                  </div>
                </div>

                <input
                  type="submit"
                  className="contact-submit"
                  value="Submit"
                />
              </form>

              {/* Success + Error messages */}
              <div className="contact-success">
                <div>Thank you! Your submission has been received!</div>
              </div>
              <div className="contact-error">
                <div>Oops! Something went wrong while submitting the form.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
