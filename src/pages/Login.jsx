import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!email.trim()) {
      errs.email = 'Please enter your email address';
    } else if (!EMAIL_RE.test(email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!password.trim()) {
      errs.password = 'Please enter your password';
    }
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    navigate('/settings', { state: { email } });
  }

  const isReady = email.trim() !== '' && password.trim() !== '';

  return (
    <div className="login-page">
      <h1>
        Signin to your
        <br />
        PopX account
      </h1>
      <p className="page-subtitle">
        Lorem ipsum dolor sit amet,
        <br />
        consectetur adipiscing elit,
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className={`input-field${errors.email ? ' has-error' : ''}`}>
          <label htmlFor="login-email">Email Address</label>
          <input
            id="login-email"
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
            }}
          />
          {errors.email && <span className="field-error-msg">{errors.email}</span>}
        </div>

        <div className={`input-field${errors.password ? ' has-error' : ''}`}>
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
            }}
          />
          {errors.password && <span className="field-error-msg">{errors.password}</span>}
        </div>

        <button
          type="submit"
          className={`btn-login${isReady ? ' active' : ''}`}
        >
          Login
        </button>
      </form>
    </div>
  );
}
