"use client";
import "../auth/styles/authentication.css";

export default function BetaTestingPage() {
  return (
    <div className="utility-image-container signup">
      <div className="primary-colour-card reveal">
        {/* Logo same as SignUpPage */}
        <div className="utility-logo"></div>

        <h1>Become a beta tester</h1>

        <div className="form-block reveal">
          <form id="email-form" className="w-form">
            <div className="form-row">
              <input
                className="light-form-field w-input"
                maxLength={256}
                name="Email"
                placeholder="Email"
                type="email"
                id="Email"
              />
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
            <div>Oops! Something went wrong while submitting the form.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
