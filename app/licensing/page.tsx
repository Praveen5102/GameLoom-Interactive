import Image from "next/image";
import "./Licenses.css";

export default function Licenses() {
  return (
    <section className="license-page">
      <div className="license-content reveal">
        {/* Page Title */}
        <h1>Licenses</h1>
        <p>
          All graphical assets in this template are licensed for personal and
          commercial use. If you’d like to use a specific asset, please check
          the license below.
        </p>

        {/* =====================
            Icons Section
        ====================== */}
        <div className="license-section">
          <div className="license-section-text reveal">
            <h2>Icons</h2>
            <p>
              These icons were created by <a href="#">Daywork</a> and are free
              to use on personal and commercial projects.
            </p>
          </div>
          <div className="license-section-media license-icons">
            <Image
              src="/images/about1.svg"
              alt="Icon 1"
              width={60}
              height={60}
            />
            <Image
              src="/images/about2.svg"
              alt="Icon 2"
              width={60}
              height={60}
            />
            <Image
              src="/images/about3.svg"
              alt="Icon 3"
              width={60}
              height={60}
            />
            <Image
              src="/images/about1.svg"
              alt="Icon 4"
              width={60}
              height={60}
            />
          </div>
        </div>

        {/* =====================
            Images Section
        ====================== */}
        <div className="license-section">
          <div className="license-section-text reveal">
            <h2>Images</h2>
            <p>
              Juniper uses royalty-free images found on{" "}
              <a href="https://unsplash.com" target="_blank">
                Unsplash
              </a>{" "}
              and{" "}
              <a href="https://pixabay.com" target="_blank">
                Pixabay
              </a>
              .
            </p>
          </div>
          <div className="license-section-media license-images">
            <Image
              src="/images/forgotpasswordbackground.jpeg"
              alt="Sample Image 1"
              width={180}
              height={120}
            />
            <Image
              src="/images/Spaceship.jpeg"
              alt="Sample Image 2"
              width={180}
              height={120}
            />
            <Image
              src="/images/Spacecraft-p-1080.jpeg"
              alt="Sample Image 3"
              width={180}
              height={120}
            />
          </div>
        </div>

        {/* =====================
            Illustrations Section
        ====================== */}
        <div className="license-section">
          <div className="license-section-text reveal">
            <h2>Illustrations</h2>
            <p>Custom illustrations created specifically for this template.</p>
          </div>
          <div className="license-section-media license-illustrations">
            <Image
              src="/images/signupbackground.jpeg"
              alt="Illustration 1"
              width={180}
              height={120}
            />
            <Image
              src="/images/loginbackground.jpeg"
              alt="Illustration 2"
              width={180}
              height={120}
            />
          </div>
        </div>

        {/* =====================
            Typography Section
        ====================== */}
        <div className="license-section">
          <div className="license-section-text reveal">
            <h2>Typography</h2>
            <p>
              Juniper uses fonts from{" "}
              <a href="https://fonts.google.com" target="_blank">
                Google
              </a>
              .
            </p>
          </div>
          <div className="license-section-media license-typography">
            <div className="font-preview reveal">Aa</div>
            <p>Inter</p>
          </div>
        </div>
      </div>
    </section>
  );
}
