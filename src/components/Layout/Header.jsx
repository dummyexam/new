import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
    const { user, logout } = useAuth();

    return (
        <header className="dashboard-header">
            <h1>Restaurant POS</h1>
            <div className="user-info">
                <div className="user-details">
                    <span className="user-name">{user?.UserName || 'User'}</span>
                    <span className="user-role">{user?.UserRole || 'Guest'}</span>
                </div>
                <button onClick={logout} className="logout-btn">Logout</button>
            </div>
        </header>
    );
}
    
export default Header;