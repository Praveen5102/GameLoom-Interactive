import "./betatesting.css";
import Image from "next/image";
export default function BetaTestingPage() {
  return (
    <div className="beta-testing-page">
      <div className="utility-image-container">
        <div className="container utility">
          <div className="content-box small">
            <div className="primary-colour-card reveal">
              <Image
                src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601b0486a59a0338c0ef3fe9_logo.svg"
                alt="Logo"
                width={120}
                height={120}
                className="utility-logo"
              />

              <h1>Become a beta tester</h1>

              <div className="form-block reveal">
                <form id="email-form" className="w-form">
                  <div className="form-row">
                    <div className="form-cell">
                      <input
                        className="light-form-field w-input"
                        maxLength={256}
                        name="Email"
                        placeholder="Email"
                        type="email"
                        id="Email"
                      />
                    </div>
                  </div>
                  <input
                    type="submit"
                    className="dark-submit-button w-button"
                    value="Apply"
                  />
                </form>

                {/* Success + Error messages */}
                <div className="white-success-message w-form-done">
                  <div>Thank you! Your submission has been received!</div>
                </div>
                <div className="white-error-message w-form-fail">
                  <div>
                    Oops! Something went wrong while submitting the form.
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
