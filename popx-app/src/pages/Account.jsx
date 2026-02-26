function Account() {
  return (
    <div className="account-page">
      <div className="account-header">
        Account Settings
      </div>
      <div className="account-content">
        <div className="profile-section">
          <div className="profile-image-wrapper">
            <img src="https://i.pravatar.cc/100" alt="profile" />
            <span className="camera-icon"></span>
          </div>
          <div className="profile-info">
            <h3>Marry Doe</h3>
            <p>marrydoe@gmail.com</p>
          </div>
        </div>
        <div className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat, Sed Diam
        </div>
      </div>
    </div>
  );
}

export default Account;
