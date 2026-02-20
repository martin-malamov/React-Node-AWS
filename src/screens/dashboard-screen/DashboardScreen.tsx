import { useContext } from 'react';
import { UserContext} from '../../context/UserContext';
import SidebarNavigation from '../../components/dashboard-layout/sidebar-navigation/SidebarNavigation';

const DashboardScreen = () => {
    const { user } = useContext(UserContext);

    return (
        <div className='dashboard-container'>
            <h1>Welcome to the Dashboard {user?.username}!</h1>
            <SidebarNavigation />
        </div>
    )
}

export default DashboardScreen;