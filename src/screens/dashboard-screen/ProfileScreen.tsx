import "./ProfileScreen.css";
import { useContext, useState } from "react";
import { UserContext } from "../../context/UserContext";
import NotificationPopup from "../../components/NotificationPopup";

const ProfileScreen = () => {
	const { user, setUser } = useContext(UserContext);
	const [newUsername, setNewUsername] = useState(user?.username || "");
	const [message, setMessage] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const handleUpdateUsername = async () => {
		if (!newUsername || newUsername.trim() === "") {
			setMessage("Username cannot be empty");
			return;
		}

		setIsLoading(true);
		setMessage("");

		try {
			const token = localStorage.getItem("token");
			const response = await fetch("http://localhost:3000/update-profile", {
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
					"Authorization": `Bearer ${token}`
				},
				body: JSON.stringify({ username: newUsername })
			});

			const data = await response.json();

			if (response.ok) {
				if (user) {
					setUser({ ...user, username: newUsername });
				}
				setMessage("Username updated successfully!");
			} else {
				setMessage(data.message || "Failed to update username");
			}
		} catch (error) {
			setMessage("Error updating username. Please try again.");
			console.error("Update username error:", error);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="profile-container">
			<h2>Profile Page</h2>
			<p>Email: {user?.email || "N/A"}</p>
			<p>Current Username: {user?.username || "Loading..."}</p>
			<div className="profile-container-username">
				<label htmlFor="changeUsername">Change Username:</label>
				<input
					type="text"
					placeholder="Update your username"
					id="changeUsername"
					name="changeUsername"
					value={newUsername}
					onChange={(e) => setNewUsername(e.target.value)}
					disabled={isLoading}
				/>
				<button onClick={handleUpdateUsername} disabled={isLoading}>
					{isLoading ? "Saving..." : "Save Changes"}
				</button>
			</div>
			{message && <NotificationPopup message={message} messageType={message.includes("success") ? "success" : "error"} onClose={() => setMessage("")} />}
		</div>
	);
};

export default ProfileScreen;
