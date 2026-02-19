import { useLocation, useNavigate } from 'react-router-dom';
import LoginScreen from '../screens/login-screen/LoginScreen';
import RegisterScreen from '../screens/register-screen/RegisterScreen';
import './AuthContainer.css';

const AuthContainer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const isLoginView = location.pathname === '/login';

  return (
    <div className="auth-container">
      <div className="auth-card">
        {isLoginView ? (
          <LoginScreen onSwitchToRegister={() => navigate('/register')} />
        ) : (
          <RegisterScreen onSwitchToLogin={() => navigate('/login')} />
        )}
      </div>
    </div>
  );
};

export default AuthContainer;
