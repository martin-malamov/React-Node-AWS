import { useContext, useMemo } from "react";
import { UserContext } from "../../context/UserContext";

const DashboardScreen = () => {
	const { user } = useContext(UserContext);

	return (
		<div className="dashboard-container">
			<h1>Welcome to the Dashboard {user?.username}!</h1>
			<p>Select an option from the sidebar to get started.</p>
		</div>
	);
};

export default DashboardScreen;
