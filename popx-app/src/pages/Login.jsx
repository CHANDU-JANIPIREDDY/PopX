function Login() {
  return (
    <div className="login-page">
      <div className="login-content">
        <h1 className="login-title">
          Signin to your<br />
          PopX account
        </h1>
        <p className="login-description">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
        <div className="login-form">
          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter email address"
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
            />
          </div>
          <button className="btn btn-login">
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
