import { Link, useNavigate } from "react-router-dom";
import "./SidebarNavigation.css";
import { UserContext } from "../../../context/UserContext";
import { useContext } from "react";

const SidebarNavigation = () => {
	const { setUser } = useContext(UserContext);
	const navigate = useNavigate();
	const handleLogout = () => {
		localStorage.removeItem("token");
		setUser(null);
		navigate("/login", { replace: true });
	};

	return (
		<nav className="sidebar-navigation-container">
			<ul>
				<li>
					<Link to="/dashboard">Dashboard</Link>
				</li>
				<li>
					<Link to="/dashboard/profile">Profile</Link>
				</li>
				<li>
					<Link to="/dashboard/statistics">Statistics</Link>
				</li>
				<li>
					<Link to="/dashboard/file-management">
						File Management Panel
					</Link>
				</li>
				<li>
					<Link to="/dashboard/settings">Settings</Link>
				</li>
				<li>
					<Link to="/login" onClick={handleLogout}>Logout</Link>
				</li>
			</ul>
		</nav>
	);
};

export default SidebarNavigation;
