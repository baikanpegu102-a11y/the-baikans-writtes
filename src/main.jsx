
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { auth } from "./firebase";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";


function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    return onAuthStateChanged(auth, setCurrentUser);
  }, []);


  async function handleEmailAuth(event) {
    event.preventDefault();
    setAuthError("");
    setAuthMessage("");
    setLoading(true);

    try {
      if (authMode === "signup") {
        await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
        setAuthMessage("Account created successfully!");
      } else {
        await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
        setAuthMessage("Login successful!");
      }

      setPassword("");
    } catch (error) {
      const messages = {
        "auth/email-already-in-use": "This email already has an account.",
        "auth/invalid-email": "Please enter a valid email.",
        "auth/weak-password": "Password must contain at least 6 characters.",
        "auth/invalid-credential": "Email or password is incorrect.",
        "auth/too-many-requests": "Too many attempts. Try again later.",
      };

      setAuthError(messages[error.code] || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setAuthError("");
    setAuthMessage("");
    setLoading(true);

    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      setAuthMessage("Google login successful!");
    } catch (error) {
      const messages = {
        "auth/popup-closed-by-user": "Login window was closed.",
        "auth/popup-blocked": "Your browser blocked the popup.",
        "auth/unauthorized-domain": "This domain is not authorized in Firebase.",
      };

      setAuthError(messages[error.code] || "Google login failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await signOut(auth);
      setAuthMessage("You have logged out.");
      setAuthError("");
    } catch {
      setAuthError("Logout failed.");
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }


  return (
    <div className="bs-site">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@400;500;600;700&display=swap');

        html { scroll-behavior: smooth; }
        body { margin: 0; background: #070711; }

        .bs-site {
          color: #f5f3ff;
          background: #070711;
          font-family: 'Rajdhani', sans-serif;
          min-height: 100vh;
          overflow: hidden;
        }

        .bs-site * { box-sizing: border-box; }
        .bs-site a { color: inherit; text-decoration: none; }
        .bs-site button, .bs-site input { font: inherit; }

        .bs-wrap {
          width: min(1160px, 90%);
          margin: auto;
        }

        .bs-nav {
          min-height: 86px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          position: sticky;
          top: 0;
          z-index: 50;
          padding: 5px 5%;
          background: rgba(7,7,17,.94);
          border-bottom: 1px solid rgba(168,85,247,.2);
          backdrop-filter: blur(18px);
        }

        .bs-logo-image {
          width: 155px;
          height: 76px;
          object-fit: contain;
        }

        .bs-navlinks {
          display: flex;
          align-items: center;
          gap: 25px;
        }

        .bs-navlinks a {
          color: #c5c1d5;
          font-size: 17px;
          font-weight: 600;
          transition: .2s;
        }

        .bs-navlinks a:hover { color: #c084fc; }

        .bs-menu {
          display: none;
          color: white;
          background: #171329;
          border: 1px solid #60418a;
          border-radius: 9px;
          padding: 8px 12px;
          font-size: 22px;
        }

        .bs-hero {
          min-height: 680px;
          display: flex;
          align-items: center;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 78% 45%, #54217a66, transparent 38%),
            radial-gradient(ellipse at 20% 80%, #123d7550, transparent 40%),
            linear-gradient(130deg,#080713,#0c0b1c 55%,#09091a);
        }

        .bs-hero:before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          opacity: .2;
          background-image:
            linear-gradient(#9b6bff22 1px,transparent 1px),
            linear-gradient(90deg,#9b6bff22 1px,transparent 1px);
          background-size: 55px 55px;
        }

        .bs-hero-inner {
          padding: 100px 0 110px;
          max-width: 760px;
        }

        .bs-eyebrow, .bs-label {
          color: #c084fc;
          letter-spacing: 3px;
          font: 700 12px Orbitron;
        }

        .bs-eyebrow { margin-bottom: 25px; }

        .bs-hero h1 {
          font: 900 clamp(42px,8vw,88px)/1.12 Orbitron;
          margin: 0;
          letter-spacing: -3px;
        }

        .bs-gradient {
          background: linear-gradient(90deg,#c084fc,#60a5fa,#e879f9);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .bs-hero p {
          color: #c3bfd3;
          font-size: 21px;
          line-height: 1.65;
          max-width: 620px;
          margin: 25px 0 32px;
        }

        .bs-actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .bs-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border: 1px solid #a855f7;
          border-radius: 9px;
          padding: 13px 23px;
          color: white;
          font-weight: 700;
          font-size: 17px;
          cursor: pointer;
          background: linear-gradient(100deg,#7e22ce,#4f46e5);
          box-shadow: 0 0 25px #9333ea44;
          transition: .2s;
        }

        .bs-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 0 32px #9333eaaa;
        }

        .bs-btn:disabled { opacity: .6; cursor: not-allowed; }
        .bs-btn-outline {
          background: transparent;
          box-shadow: none;
          border-color: #4b4a67;
        }

        .bs-hero-note {
          color: #8d89a5 !important;
          font: 600 12px Orbitron !important;
          letter-spacing: 3px;
          margin-top: 42px !important;
        }

        .bs-section {
          padding: 100px 0;
          scroll-margin-top: 90px;
        }

        .bs-section-dark { background: #0b0a18; }
        .bs-section-head { margin-bottom: 42px; }

        .bs-section h2 {
          font: 800 clamp(30px,5vw,48px) Orbitron;
          margin: 13px 0;
        }

        .bs-section-head p {
          color: #a6a3ba;
          font-size: 19px;
          max-width: 650px;
        }

        .bs-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 20px;
        }

        .bs-card {
          border: 1px solid #28243e;
          border-radius: 16px;
          padding: 27px;
          background: linear-gradient(145deg,#151326,#0e0d1b);
          transition: .25s;
          min-width: 0;
        }

        .bs-card:hover {
          border-color: #8b5cf6;
          transform: translateY(-5px);
          box-shadow: 0 12px 40px #6d28d933;
        }

        .bs-card-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          font-size: 27px;
          border-radius: 14px;
          margin-bottom: 22px;
          background: #5b21b633;
          border: 1px solid #8b5cf655;
        }

        .bs-card h3 {
          font: 700 20px Orbitron;
          margin: 0 0 12px;
        }

        .bs-card p {
          color: #a6a3ba;
          font-size: 17px;
          line-height: 1.55;
          margin: 0;
        }



        .bs-founder {
          display: grid;
          grid-template-columns: 180px 1fr;
          gap: 30px;
          align-items: center;
          max-width: 850px;
          margin: auto;
          border: 1px solid #302745;
          border-radius: 18px;
          padding: 30px;
          background: #11101e;
        }

        .bs-founder-mark {
          width: 160px;
          height: 160px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          font: 900 75px Orbitron;
          color: white;
          background: radial-gradient(circle,#7437b8,#14152d 70%);
          border: 2px solid #a855f7;
          box-shadow: 0 0 35px #9333ea55;
        }

        .bs-founder h3 {
          font: 800 25px Orbitron;
          margin: 0 0 10px;
        }

        .bs-founder p {
          color: #a6a3ba;
          font-size: 18px;
          line-height: 1.6;
        }

        .bs-status {
          color: #86efac;
          font-size: 13px;
          letter-spacing: 2px;
          font-weight: 700;
        }

        .bs-login { max-width: 520px; margin: auto; }

        .bs-login label {
          display: block;
          color: #d8d4e7;
          margin: 14px 0 7px;
          font-size: 16px;
        }

        .bs-login input {
          width: 100%;
          padding: 13px;
          color: white;
          background: #090815;
          border: 1px solid #40345d;
          border-radius: 8px;
          outline: none;
        }

        .bs-login input:focus { border-color: #a855f7; }
        .bs-login .bs-btn { width: 100%; margin-top: 18px; }
        .bs-error { color: #fca5a5; margin-top: 15px; }
        .bs-success { color: #86efac; margin-top: 15px; }

        .bs-footer {
          padding: 40px 5%;
          text-align: center;
          border-top: 1px solid #28223b;
          color: #89859d;
          background: #070711;
        }

        .bs-footer-logo {
          width: 220px;
          height: 145px;
          object-fit: contain;
          display: block;
          margin: 0 auto 10px;
        }



        @media(max-width:800px) {
          .bs-navlinks {
            display: none;
            position: absolute;
            top: 85px;
            left: 0;
            right: 0;
            padding: 22px 5%;
            background: #0c0b19;
            border-bottom: 1px solid #3c2a5a;
            flex-direction: column;
            align-items: flex-start;
          }

          .bs-navlinks.open { display: flex; }
          .bs-menu { display: block; }
          .bs-grid { grid-template-columns: 1fr; }

          .bs-founder {
            grid-template-columns: 1fr;
            text-align: center;
            justify-items: center;
          }

          .bs-hero { min-height: 590px; }
          .bs-hero-inner { padding: 75px 0; }
          .bs-section { padding: 75px 0; }
        }

        @media(max-width:420px) {
          .bs-logo-image { width: 130px; height: 72px; }
          .bs-hero h1 { letter-spacing: -2px; }
        }
      `}</style>

      {/* NAVIGATION */}

      <nav className="bs-nav">
        <a href="#home" onClick={closeMenu}>
          <img
            className="bs-logo-image"
            src="/baikan-studios-logo.png"
            alt="BAiKAN STUDIOS"
          />
        </a>

        <button
          className="bs-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`bs-navlinks ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#games" onClick={closeMenu}>Games</a>
          <a href="#development" onClick={closeMenu}>Development</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a href="#account" onClick={closeMenu}>Account</a>
        </div>
      </nav>

      {/* HERO */}

      <header className="bs-hero" id="home">
        <div className="bs-wrap">
          <div className="bs-hero-inner">
            <div className="bs-eyebrow">
              INDEPENDENT GAME STUDIO · EST. 2026
            </div>

            <h1>
              WE BUILD<br />
              <span className="bs-gradient">NEW WORLDS.</span>
            </h1>

            <p>
              Welcome to BAiKAN STUDIOS — a creative game-development
              project focused on imaginative worlds, exciting gameplay
              and futuristic experiences.
            </p>

            <div className="bs-actions">
              <a className="bs-btn" href="#about">
                Discover Our Studio ↗
              </a>

              <a className="bs-btn bs-btn-outline" href="#about">
                Meet the Founder
              </a>
            </div>

            <p className="bs-hero-note">
              IMAGINE · CREATE · PLAY
            </p>
          </div>
        </div>
      </header>

      {/* ABOUT */}

      <section className="bs-section bs-section-dark" id="about">
        <div className="bs-wrap">
          <div className="bs-section-head">
            <div className="bs-label">WHO WE ARE</div>
            <h2>
              About <span className="bs-gradient">The Studio</span>
            </h2>
            <p>
              A small independent creative project with big ideas
              for creative and interactive experiences.
            </p>
          </div>

          <div className="bs-grid">
            <article className="bs-card">
              <div className="bs-card-icon">🎮</div>
              <h3>Our Mission</h3>
              <p>
                To learn game development and create enjoyable,
                imaginative gaming experiences.
              </p>
            </article>

            <article className="bs-card">
              <div className="bs-card-icon">🌌</div>
              <h3>Our Vision</h3>
              <p>
                To keep exploring new ideas, improving our skills
                and building original game worlds.
              </p>
            </article>

            <article className="bs-card">
              <div className="bs-card-icon">⚡</div>
              <h3>Our Values</h3>
              <p>
                Creativity, curiosity, learning, originality
                and continuous improvement.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* GAMES */}

      <section className="bs-section bs-section-dark" id="games">
        <div className="bs-wrap">
          <div className="bs-section-head">
            <div className="bs-label">PLAY OUR PROJECTS</div>
            <h2>
              Our <span className="bs-gradient">Games</span>
            </h2>
            <p>
              Explore games created as part of the BAiKAN STUDIOS journey.
            </p>
          </div>

          <div className="bs-grid">
            <article className="bs-card">
              <div className="bs-card-icon">🚀</div>
              <div className="bs-status">● AVAILABLE TO PLAY</div>
              <h3>NEXUS 2099</h3>
              <p>
                Enter a futuristic world and experience the NEXUS 2099
                adventure, created by BAiKAN STUDIOS.
              </p>
              <div style={{ marginTop: "22px" }}>
                <a
                  className="bs-btn"
                  href="/games/nexus-2099/index.html"
                  target="_blank"
                  rel="noreferrer"
                >
                  PLAY NOW ↗
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* DEVELOPMENT */}

      <section className="bs-section" id="development">
        <div className="bs-wrap">
          <div className="bs-section-head">
            <div className="bs-label">BUILDING IN PUBLIC</div>
            <h2>
              Development <span className="bs-gradient">Roadmap</span>
            </h2>
            <p>
              Our current focus and the next milestones for the studio.
            </p>
          </div>

          <div className="bs-grid">
            <article className="bs-card">
              <div className="bs-status">● CURRENT FOCUS</div>
              <h3>Creative Ideas</h3>
              <p>
                Exploring original concepts and turning imagination
                into meaningful digital experiences.
              </p>
            </article>

            <article className="bs-card">
              <div className="bs-status">● LEARNING</div>
              <h3>Design & Technology</h3>
              <p>
                Learning modern tools, design skills and technology
                to build better creative projects.
              </p>
            </article>

            <article className="bs-card">
              <div className="bs-status">○ FUTURE GOAL</div>
              <h3>New Projects</h3>
              <p>
                Developing fresh ideas and expanding the BAiKAN STUDIOS
                creative journey step by step.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FOUNDER */}

      <section className="bs-section bs-section-dark">
        <div className="bs-wrap">
          <div className="bs-section-head">
            <div className="bs-label">
              THE PERSON BEHIND THE PROJECT
            </div>
            <h2>
              Meet the <span className="bs-gradient">Founder</span>
            </h2>
          </div>

          <div className="bs-founder">
            <div className="bs-founder-mark">B</div>

            <div>
              <h3>Baikan Pegu</h3>
              <div className="bs-status">
                FOUNDER & GAME CREATOR
              </div>

              <p>
                I'm an aspiring game creator from Assam, India.
                I enjoy exploring technology, AI and gaming.
                BAiKAN STUDIOS is my creative project where I learn,
                experiment and work towards building original games.
              </p>

              <p>
                <strong>My goal:</strong> Imagine · Create · Play.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section className="bs-section" id="contact">
        <div className="bs-wrap">
          <div className="bs-section-head">
            <div className="bs-label">LET'S CONNECT</div>
            <h2>
              Welcome to <span className="bs-gradient">Our World</span>
            </h2>
            <p>
              Thank you for visiting BAiKAN STUDIOS.
              Follow the development journey as we continue
              learning and creating.
            </p>
          </div>

          <a
            className="bs-btn"
            href="https://www.instagram.com/_.baikan_/"
            target="_blank"
            rel="noreferrer"
          >
            Visit Instagram ↗
          </a>
        </div>
      </section>

      {/* ACCOUNT */}

      <section className="bs-section bs-section-dark" id="account">
        <div className="bs-wrap">
          <div className="bs-section-head">
            <div className="bs-label">VISITOR ACCOUNT</div>
            <h2>
              Studio <span className="bs-gradient">Account</span>
            </h2>
            <p>
              Sign in or create an account using Firebase authentication.
            </p>
          </div>

          <div className="bs-card bs-login">
            {currentUser ? (
              <>
                <h3>Welcome!</h3>

                <p>
                  Signed in as{" "}
                  {currentUser.displayName || currentUser.email}
                </p>

                <button
                  className="bs-btn"
                  onClick={handleLogout}
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <div className="bs-actions">
                  <button
                    className={`bs-btn ${
                      authMode === "login" ? "" : "bs-btn-outline"
                    }`}
                    type="button"
                    onClick={() => {
                      setAuthMode("login");
                      setAuthError("");
                      setAuthMessage("");
                    }}
                  >
                    Login
                  </button>

                  <button
                    className={`bs-btn ${
                      authMode === "signup" ? "" : "bs-btn-outline"
                    }`}
                    type="button"
                    onClick={() => {
                      setAuthMode("signup");
                      setAuthError("");
                      setAuthMessage("");
                    }}
                  >
                    Sign Up
                  </button>
                </div>

                <form onSubmit={handleEmailAuth}>
                  <label>Email address</label>

                  <input
                    type="email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                  />

                  <label>Password</label>

                  <input
                    type="password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    placeholder="At least 6 characters"
                    minLength={6}
                    autoComplete={
                      authMode === "signup"
                        ? "new-password"
                        : "current-password"
                    }
                    required
                  />

                  <button
                    className="bs-btn"
                    type="submit"
                    disabled={loading}
                  >
                    {loading
                      ? "Please wait..."
                      : authMode === "signup"
                      ? "Create Account"
                      : "Login with Email"}
                  </button>
                </form>

                <button
                  className="bs-btn bs-btn-outline"
                  onClick={handleGoogleLogin}
                  disabled={loading}
                >
                  Continue with Google
                </button>
              </>
            )}

            {authError && (
              <p className="bs-error" role="alert">
                {authError}
              </p>
            )}

            {authMessage && (
              <p className="bs-success" role="status">
                {authMessage}
              </p>
            )}

            <p
              style={{
                color: "#89859d",
                fontSize: "14px",
                marginTop: "18px",
              }}
            >
              Keep your password private.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="bs-footer">
        <img
          className="bs-footer-logo"
          src="/baikan-studios-logo.png"
          alt="BAiKAN STUDIOS official logo"
        />

        <p>IMAGINE · CREATE · PLAY</p>
        <p>© 2026 BAiKAN STUDIOS. All rights reserved.</p>
      </footer>

    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
