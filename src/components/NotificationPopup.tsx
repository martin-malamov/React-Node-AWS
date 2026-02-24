import './NotificationPopup.css';
import { useEffect } from 'react';

interface NotificationPopupProps {
	message: string;
	messageType: "success" | "error";
	onClose: () => void;
}

const NotificationPopup = ({ message, messageType, onClose }: NotificationPopupProps) => {
	console.log("notificationpopup rendered with message:", message, "and type:", messageType);
	
	useEffect(() => {
		const timer = setTimeout(() => {
			onClose();
		}, 5000);

		return () => clearTimeout(timer);
	}, [onClose]);

	return (
		<div className={`notification-container ${messageType}`}>
			<p>{message}</p>
		</div>
	)
}

export default NotificationPopup;