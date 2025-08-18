"use client";
import Link from "next/link";
import Image from "next/image";
import "./signup.css";

export default function SignUpPage() {
  return (
    <div className="utility-image-container">
      <div className="container utility">
        <div className="content-box small">
          <div className="primary-colour-card">
            <Image
              src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601b0486a59a0338c0ef3fe9_logo.svg"
              alt="Logo"
              width={120}
              height={120}
              className="utility-logo"
            />

            <h1>Create account</h1>

            <div className="form-block">
              <form id="email-form" className="w-form">
                <div className="form-row">
                  <div className="form-cell">
                    <input
                      className="light-form-field w-input"
                      maxLength={256}
                      name="Username"
                      placeholder="Username"
                      type="text"
                      id="Username"
                    />
                  </div>
                </div>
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
                <div className="form-row">
                  <div className="form-cell">
                    <input
                      className="light-form-field w-input"
                      maxLength={256}
                      name="Password"
                      placeholder="Password"
                      type="password"
                      id="Password"
                    />
                  </div>
                </div>
                <input
                  type="submit"
                  className="dark-submit-button w-button"
                  value="Create account"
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

            <Link
              href="/auth/login-page"
              className="white-text-button w-inline-block"
            >
              <div>Log In</div>
              <Image
                src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/601a448d2da74a2cfa2d3672_Right%20Arrow.svg"
                alt="Link Arrow"
                width={20}
                height={20}
                className="button-arrow"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
