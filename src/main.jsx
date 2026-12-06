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
