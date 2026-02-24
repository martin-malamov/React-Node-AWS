import { Outlet } from 'react-router-dom';
import SidebarNavigation from './sidebar-navigation/SidebarNavigation';
import './DashboardLayout.css';

const DashboardLayout = () => {
  return (
    <div className="dashboard-layout">
      <SidebarNavigation />
      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
