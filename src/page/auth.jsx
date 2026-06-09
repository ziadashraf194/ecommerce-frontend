import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser, setSession } from "../services/auth";

const AuthPage = ({ onLoginSuccess }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await loginUser(form.email, form.password);
      setSession(data.token, data.user);
      if (onLoginSuccess) onLoginSuccess();
      if (data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await registerUser(
        form.firstName,
        form.lastName,
        form.email,
        form.password
      );
      setSession(data.token, data.user);
      if (onLoginSuccess) onLoginSuccess();
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute bottom-[5%] -right-[5%] w-[30%] h-[30%] rounded-full bg-secondary/5 blur-[100px]"></div>
      </div>

      <main className="flex items-center justify-center min-h-screen px-margin-mobile md:px-margin-desktop py-2xl">
        <div className="w-full max-w-[440px] relative">
          <div className="flex justify-center mb-xl">
            <a className="group flex items-center gap-sm" href="/">
              <span className="font-display-lg text-display-lg-mobile tracking-tighter text-on-surface">
                AURA
              </span>
            </a>
          </div>

          <section
            id="login-form"
            className={`glass-card rounded-xl p-lg md:p-xl transition-soft ${
              isSignup
                ? "opacity-0 -translate-y-10 pointer-events-none absolute inset-0 z-0"
                : "opacity-100 translate-y-0 relative z-10"
            }`}
          >
            <div className="mb-lg">
              <h1 className="font-headline-md text-headline-md-mobile md:text-headline-md mb-xs">
                Welcome back
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Access your curated aesthetic workspace.
              </p>
            </div>

            <div className="relative flex items-center mb-xl">
              <div className="flex-grow border-t border-outline-variant/20"></div>
              <span className="flex-shrink mx-md font-label-sm text-label-sm text-outline-variant uppercase">
                or continue with
              </span>
              <div className="flex-grow border-t border-outline-variant/20"></div>
            </div>

            <form className="space-y-lg" onSubmit={handleLogin}>
              <div>
                <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-md py-md focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-soft font-body-md"
                  placeholder="name@aura.com"
                />
              </div>
              <div>
                <div className="flex justify-between items-center mb-sm">
                  <label className="block font-label-md text-label-md text-on-surface-variant">
                    Password
                  </label>
                  <a
                    className="font-label-sm text-label-sm text-primary hover:underline"
                    href="#"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <input
                    name="password"
                    type="password"
                    required
                    value={form.password}
                    onChange={handleChange}
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-md py-md focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-soft font-body-md"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {error && !isSignup && (
                <div className="bg-error-container/10 border border-error-container/20 text-error text-sm p-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-on-primary py-md rounded-lg font-label-md text-label-md hover:bg-primary-container hover:shadow-lg transition-soft active:scale-[0.98] mt-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <p className="mt-xl text-center font-body-md text-body-md text-on-surface-variant">
              Don't have an account?{" "}
              <button
                className="text-primary font-medium hover:underline"
                onClick={() => setIsSignup(true)}
              >
                Create account
              </button>
            </p>
          </section>

          <section
            id="signup-form"
            className={`glass-card rounded-xl p-lg md:p-xl transition-soft ${
              isSignup
                ? "opacity-100 translate-y-0 relative z-10"
                : "opacity-0 translate-y-10 pointer-events-none absolute inset-0 z-0"
            }`}
          >
            <div className="mb-lg">
              <h1 className="font-headline-md text-headline-md-mobile md:text-headline-md mb-xs">
                Join AURA
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Start your journey with minimal precision.
              </p>
            </div>

            <div className="relative flex items-center mb-xl">
              <div className="flex-grow border-t border-outline-variant/20"></div>
              <span className="flex-shrink mx-md font-label-sm text-label-sm text-outline-variant uppercase">
                register with email
              </span>
              <div className="flex-grow border-t border-outline-variant/20"></div>
            </div>

            <form className="space-y-md" onSubmit={handleRegister}>
              <div className="grid grid-cols-2 gap-md">
                <div>
                  <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">
                    First Name
                  </label>
                  <input
                    name="firstName"
                    type="text"
                    required
                    value={form.firstName}
                    onChange={handleChange}
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-md py-md focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-soft font-body-md"
                    placeholder="Jane"
                  />
                </div>
                <div>
                  <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">
                    Last Name
                  </label>
                  <input
                    name="lastName"
                    type="text"
                    required
                    value={form.lastName}
                    onChange={handleChange}
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-md py-md focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-soft font-body-md"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-md py-md focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-soft font-body-md"
                  placeholder="name@aura.com"
                />
              </div>
              <div>
                <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">
                  Password
                </label>
                <input
                  name="password"
                  type="password"
                  required
                  value={form.password}
                  onChange={handleChange}
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-md py-md focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-soft font-body-md"
                  placeholder="Min. 8 characters"
                />
              </div>
              <div className="flex items-start gap-md mt-md">
                <input
                  className="mt-unit w-md h-md rounded text-primary border-outline-variant/30 focus:ring-primary/20 cursor-pointer"
                  id="terms"
                  type="checkbox"
                  required
                />
                <label
                  className="font-label-sm text-label-sm text-on-surface-variant leading-relaxed"
                  htmlFor="terms"
                >
                  I agree to the{" "}
                  <a className="text-primary hover:underline" href="#">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a className="text-primary hover:underline" href="#">
                    Privacy Policy
                  </a>
                  .
                </label>
              </div>

              {error && isSignup && (
                <div className="bg-error-container/10 border border-error-container/20 text-error text-sm p-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-on-primary py-md rounded-lg font-label-md text-label-md hover:bg-primary-container hover:shadow-lg transition-soft active:scale-[0.98] mt-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="mt-xl text-center font-body-md text-body-md text-on-surface-variant">
              Already have an account?{" "}
              <button
                className="text-primary font-medium hover:underline"
                onClick={() => setIsSignup(false)}
              >
                Sign in
              </button>
            </p>
          </section>
        </div>
      </main>

      <div
        id="toast"
        className={`fixed bottom-lg right-lg glass-card px-lg py-md rounded-xl transform transition-all duration-500 z-50 flex items-center gap-sm ${
          showToast ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
        }`}
      >
        <span className="material-symbols-outlined text-tertiary">check_circle</span>
        <span className="font-label-md text-label-md text-on-surface">
          Action completed successfully.
        </span>
      </div>
    </div>
  );
};

export default AuthPage;