import { useState } from 'react';
import { Eye, EyeOff, ShieldCheck, Sparkles, ArrowLeft } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import pavunLogo from '../assets/pavun_logo.png';
import editorialSaree from '../assets/new_banner_sarees/saree_kanjivaram_gold_desktop.jpg';
import './AuthPage.css';

const CURRENT_YEAR = new Date().getFullYear();

interface AuthPageProps {
  initialMode?: 'login' | 'signup';
  onSuccess: () => void;
  onNavigateHome: () => void;
}

export function AuthPage({
  initialMode = 'signup',
  onSuccess,
  onNavigateHome,
}: AuthPageProps) {
  const { login, updateProfile } = useAuthStore();
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');

  const isSignup = mode === 'signup';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isSignup && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (isSignup && !agreeTerms) {
      setError('Please agree to the Terms, Privacy Policy and Atelier Care.');
      return;
    }

    login(email.trim(), 'CUSTOMER');
    if (isSignup && name.trim()) {
      updateProfile({ fullName: name.trim() });
    }
    onSuccess();
  };

  const handleGoogleAuth = () => {
    login('patron@pavun.in', 'CUSTOMER');
    onSuccess();
  };

  const toggleMode = () => {
    setMode(isSignup ? 'login' : 'signup');
    setError('');
  };

  return (
    <div className="pavun-auth-page">
      {/* Left Column: Form */}
      <div className="pavun-auth-left">
        <div className="pavun-auth-topbar">
          <button
            type="button"
            onClick={onNavigateHome}
            className="pavun-auth-brand"
            aria-label="Return to Pavun Home"
          >
            <img src={pavunLogo} alt="PAVUN" className="pavun-auth-logo" />
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="pavun-auth-back-btn"
          >
            <ArrowLeft size={16} />
            <span>Back to Store</span>
          </button>
        </div>

        <div className="pavun-auth-form-wrap">
          <div className="pavun-auth-header">
            <h1 className="pavun-auth-title">
              {isSignup ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="pavun-auth-subtitle">
              {isSignup
                ? 'Begin your bespoke journey with Pavun Atelier privileges'
                : 'Sign in to access your Pavun Atelier wardrobe & orders'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleGoogleAuth}
            className="pavun-auth-google-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>{isSignup ? 'Sign up with Google' : 'Login with Google'}</span>
          </button>

          <div className="pavun-auth-divider">
            <span>or</span>
          </div>

          <form onSubmit={handleSubmit} className="pavun-auth-form" noValidate>
            {isSignup && (
              <div className="pavun-auth-field">
                <label htmlFor="auth-name" className="pavun-auth-label">
                  Name<span>*</span>
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="pavun-auth-input"
                  autoComplete="name"
                />
              </div>
            )}

            <div className="pavun-auth-field">
              <label htmlFor="auth-email" className="pavun-auth-label">
                Email<span>*</span>
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="pavun-auth-input"
                autoComplete="email"
              />
            </div>

            <div className="pavun-auth-field">
              <label htmlFor="auth-password" className="pavun-auth-label">
                Password<span>*</span>
              </label>
              <div className="pavun-auth-password-wrap">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pavun-auth-input pavun-auth-input--password"
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="pavun-auth-eye-btn"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {isSignup ? (
              <label className="pavun-auth-checkbox-row">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="pavun-auth-checkbox"
                />
                <span>I agree to all Terms, Privacy Policy and Atelier Care</span>
              </label>
            ) : (
              <div className="pavun-auth-login-options">
                <label className="pavun-auth-checkbox-row">
                  <input type="checkbox" className="pavun-auth-checkbox" defaultChecked />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => setError('Password reset link sent to your email if registered.')}
                  className="pavun-auth-forgot-btn"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {error && <p className="pavun-auth-error">{error}</p>}

            <button type="submit" className="pavun-auth-submit-btn">
              {isSignup ? 'Sign Up' : 'Log In'}
            </button>
          </form>

          <p className="pavun-auth-switch">
            {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button type="button" onClick={toggleMode} className="pavun-auth-switch-btn">
              {isSignup ? 'Log in' : 'Sign up'}
            </button>
          </p>
        </div>

        <p className="pavun-auth-footer-note">
          © {CURRENT_YEAR} PAVUN Haute Couture. All rights reserved.
        </p>
      </div>

      {/* Right Column: Editorial Showcase */}
      <div className="pavun-auth-right">
        <div className="pavun-auth-showcase">
          <img
            src={editorialSaree}
            alt="Pavun Handwoven Kanjivaram Silk Saree"
            className="pavun-auth-showcase-img"
          />
          <div className="pavun-auth-showcase-overlay" />

          <div className="pavun-auth-showcase-content">
            <h2 className="pavun-auth-showcase-title">
              Discovering the Finest Couture for Your Wardrobe
            </h2>
            <p className="pavun-auth-showcase-desc">
              Our atelier crafts heirloom Kanjivarams, pure zari weaves, and bespoke bridal ensembles tailored for timeless occasions.
            </p>
            <div className="pavun-auth-badges">
              <span className="pavun-auth-badge">
                <ShieldCheck size={16} />
                100% Pure Zari
              </span>
              <span className="pavun-auth-badge">
                <Sparkles size={16} />
                Complimentary Tailoring
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
