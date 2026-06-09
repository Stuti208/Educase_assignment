import { useLocation } from 'react-router-dom';
import avatarImg from '../assets/download.png';

export default function AccountSettings() {
  const { state } = useLocation();
  const name = state?.fullName || 'Marry Doe';
  const email = state?.email || 'Marry@Gmail.Com';

  return (
    <div className="settings-page">
      <div className="settings-topbar">Account Settings</div>

      <div className="settings-card">
        <div className="settings-profile">
          <div className="profile-header">
            <div className="avatar-wrapper">
              <img src={avatarImg} alt={name} className="avatar-img" />
              <div className="avatar-edit">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z" />
                  <path d="M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9Zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5Z" />
                </svg>
              </div>
            </div>
            <div className="profile-details">
              <p className="profile-name">{name}</p>
              <p className="profile-email">{email}</p>
            </div>
          </div>
        </div>


        <p className="settings-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>

        <hr className="settings-divider" />
      </div>
    </div>
  );
}
