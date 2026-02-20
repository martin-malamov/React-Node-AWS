import { useState , SubmitEvent, createContext, useContext} from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';

interface LoginScreenProps {
  onSwitchToRegister?: () => void;
}

const LoginScreen = ({ onSwitchToRegister }: LoginScreenProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    

    fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    }).then(response => response.json())
    .then(data => {
        if(data.token) {
            localStorage.setItem('token', data.token);
            alert(data.message);
            setUser({ email, username: data.username });
            navigate('/dashboard');
        } else {
            alert(data.message);
        }
    })
    .catch((error) => {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
    });
    console.log('Login attempt:', { email, password });
  };

  return (
    <div className="auth-form">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
      {onSwitchToRegister && (
        <p className="switch-auth">
          Don't have an account?{' '}
          <button type="button" onClick={onSwitchToRegister}>
            Register here
          </button>
        </p>
      )}
    </div>
  );
};

export default LoginScreen;
