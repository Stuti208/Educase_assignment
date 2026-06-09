import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CreateAccount() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
  });

  const [errors, setErrors] = useState({});

  function handleChange(field) {
    return (e) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    };
  }

  function validate() {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Please enter your full name';
    if (!form.phone.trim()) errs.phone = 'Please enter your phone number';
    if (!form.email.trim()) {
      errs.email = 'Please enter your email address';
    } else if (!EMAIL_RE.test(form.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!form.password.trim()) {
      errs.password = 'Please enter your password';
    } else if (form.password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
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
    navigate('/settings', { state: form });
  }

  return (
    <div className="create-page">
      <h1>
        Create your
        <br />
        PopX account
      </h1>

      <form className="create-form" onSubmit={handleSubmit} noValidate>
        <div className="form-fields">
          <div className={`input-field${errors.fullName ? ' has-error' : ''}`}>
            <label htmlFor="full-name">
              Full Name<span className="required-star">*</span>
            </label>
            <input
              id="full-name"
              type="text"
              placeholder="Marry Doe"
              value={form.fullName}
              onChange={handleChange('fullName')}
            />
            {errors.fullName && <span className="field-error-msg">{errors.fullName}</span>}
          </div>

          <div className={`input-field${errors.phone ? ' has-error' : ''}`}>
            <label htmlFor="phone">
              Phone number<span className="required-star">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="+91 00000 00000"
              value={form.phone}
              onChange={handleChange('phone')}
            />
            {errors.phone && <span className="field-error-msg">{errors.phone}</span>}
          </div>

          <div className={`input-field${errors.email ? ' has-error' : ''}`}>
            <label htmlFor="email">
              Email address<span className="required-star">*</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange('email')}
            />
            {errors.email && <span className="field-error-msg">{errors.email}</span>}
          </div>

          <div className={`input-field${errors.password ? ' has-error' : ''}`}>
            <label htmlFor="password">
              Password<span className="required-star"> *</span>
            </label>
            <input
              id="password"
              type="password"
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={handleChange('password')}
            />
            {errors.password && <span className="field-error-msg">{errors.password}</span>}
          </div>

          <div className="input-field">
            <label htmlFor="company">Company name</label>
            <input
              id="company"
              type="text"
              placeholder="Your company"
              value={form.company}
              onChange={handleChange('company')}
            />
          </div>

          <div className="radio-group">
            <span className="radio-question">
              Are you an Agency?<span className="required-star">*</span>
            </span>
            <div className="radio-options">
              <label className="radio-option">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={form.isAgency === 'yes'}
                  onChange={handleChange('isAgency')}
                />
                Yes
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={form.isAgency === 'no'}
                  onChange={handleChange('isAgency')}
                />
                No
              </label>
            </div>
          </div>
        </div>

        <div className="create-bottom">
          <button type="submit" className="btn-primary">
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
}
