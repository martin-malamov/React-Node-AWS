import './SidebarNavigation.css';

const SidebarNavigation = () => {
  return (
    <nav className="sidebar-navigation-container">
      <ul>
        <li><a href="/dashboard">Dashboard</a></li>
        <li><a href="/profile">Profile</a></li>
        <li><a href="/statistics">Statistics</a></li>
        <li><a href="/file-management">File Management Panel</a></li>
        <li><a href="/settings">Settings</a></li>
        <li><a href="/logout">Logout</a></li>
      </ul>
    </nav>
  );
}

export default SidebarNavigation;