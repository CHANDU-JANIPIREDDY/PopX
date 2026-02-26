import { useNavigate } from 'react-router-dom';

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-page">
      <div className="welcome-content">
        <h1 className="welcome-title">Welcome to PopX</h1>
        <p className="welcome-description">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
        <button
          className="btn btn-create-account"
          onClick={() => navigate('/register')}
        >
          Create Account
        </button>
        <button
          className="btn btn-already-registered"
          onClick={() => navigate('/login')}
        >
          Already Registered
        </button>
      </div>
    </div>
  );
}

export default Welcome;
