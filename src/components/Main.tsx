import HomeScreen from "../screens//HomeScreen";
import AuthContainer from "../components/AuthContainer";
import DashboardScreen from "../screens/dashboard-screen/DashboardScreen.tsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./Main.css";
import { UserProvider } from "../context/UserContext.tsx";

const Main = () => {
  return (
    <main className="main-container">
      <UserProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/login" element={<AuthContainer />} />
            <Route path="/register" element={<AuthContainer />} />
            <Route path="/dashboard" element={<DashboardScreen />} />
          </Routes>
        </Router>
      </UserProvider>
    </main>
  );
};

export default Main;
