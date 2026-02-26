function Register() {
  return (
    <div className="register-page">
      <div className="form-content">
        <h1 className="register-title">
          Create your<br />
          PopX account
        </h1>
        <div className="input-group">
          <label>Full Name <span className="required">*</span></label>
          <input type="text" placeholder="Enter full name" />
        </div>
        <div className="input-group">
          <label>Phone number <span className="required">*</span></label>
          <input type="tel" placeholder="Enter phone number" />
        </div>
        <div className="input-group">
          <label>Email address <span className="required">*</span></label>
          <input type="email" placeholder="Enter email address" />
        </div>
        <div className="input-group">
          <label>Password <span className="required">*</span></label>
          <input type="password" placeholder="Enter password" />
        </div>
        <div className="input-group">
          <label>Company name</label>
          <input type="text" placeholder="Enter company name" />
        </div>
        <div className="agency-question">
          <p>Are you an Agency?<span className="required">*</span></p>
          <div className="radio-group">
            <label className="radio-option">
              <input type="radio" name="agency" value="yes" />
              <span className="radio-custom"></span>
              <span className="radio-label">Yes</span>
            </label>
            <label className="radio-option">
              <input type="radio" name="agency" value="no" />
              <span className="radio-custom"></span>
              <span className="radio-label">No</span>
            </label>
          </div>
        </div>
      </div>
      <button className="btn btn-create-account-register">
        Create Account
      </button>
    </div>
  );
}

export default Register;
