# PopX — Educase Assignment

A mobile-first React app built as an assignment for Educase. It replicates a simple onboarding and account settings UI for a fictional app called **PopX**, presented inside a phone frame.

## Pages

| Route | Page | Description |
|---|---|---|
| `/` | Welcome | Landing screen with options to create an account or log in |
| `/register` | Create Account | Registration form with validation (name, phone, email, password, company, agency toggle) |
| `/login` | Login | Sign-in form with email/password validation |
| `/settings` | Account Settings | Profile page showing the logged-in user's name, email, and avatar |

## Tech Stack

- **React 19** with React Router v6
- **Vite** — dev server and build tool
- **Plain CSS** — no utility framework

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── App.jsx              # Router setup and phone-frame wrapper
├── App.css              # Global styles
├── index.css
├── main.jsx
├── assets/
│   └── download.png     # Default avatar image
└── pages/
    ├── Welcome.jsx
    ├── Login.jsx
    ├── CreateAccount.jsx
    └── AccountSettings.jsx
```

## Notes

- Form data (name, email) is passed via React Router `location.state` from Login/Register to Account Settings — there is no backend or persistent storage.
- The UI is designed to render inside a centered phone-frame container.
