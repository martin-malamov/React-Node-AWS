import HomeScreen from "../screens//HomeScreen";
import AuthContainer from "../components/AuthContainer";
import DashboardScreen from "../screens/dashboard-screen/DashboardScreen.tsx";
import ProfileScreen from "../screens/dashboard-screen/ProfileScreen.tsx";
import StatisticsScreen from "../screens/dashboard-screen/StatisticsScreen.tsx";
import DashboardLayout from "../components/dashboard-layout/DashboardLayout.tsx";
import Logout from "./Logout.tsx";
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
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<DashboardScreen />} />
              <Route path="profile" element={<ProfileScreen />} />
              <Route path="statistics" element={<StatisticsScreen />} />
            </Route>
          </Routes>
        </Router>
      </UserProvider>
    </main>
  );
};

export default Main;
