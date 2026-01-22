import React from 'react';
import { useAuth } from '../../context/AuthContext';
import Header from '../../components/Layout/Header';
import './Dashboard.css';

const Dashboard = () => {
    const { user, logout } = useAuth();

    // Permissions/Features map based on user role
    const getFeatures = (role) => {
        switch (role?.toLowerCase()) {
            case 'manager':
                return [
                    { title: 'Staff Management', desc: 'Manage waiters, chefs, and cashiers' },
                    { title: 'Menu Management', desc: 'Add or edit menu items' },
                    { title: 'Sales Reports', desc: 'View daily and monthly sales' },
                    { title: 'Table Management', desc: 'View and manage all tables' }
                ];
            case 'waiter':
                return [
                    { title: 'New Order', desc: 'Create a new order for a table' },
                    { title: 'My Orders', desc: 'View active orders served by you' },
                    { title: 'Table Status', desc: 'Check free/occupied tables' }
                ];
            case 'chef':
                return [
                    { title: 'Kitchen View', desc: 'View pending orders to prepare' },
                    { title: 'Menu Availability', desc: 'Mark items as out of stock' }
                ];
            case 'cashier':
                return [
                    { title: 'Process Payment', desc: 'Finalize orders and take payment' },
                    { title: 'Active Orders', desc: 'View orders ready for payment' },
                    { title: 'Invoices', desc: 'View past transactions' }
                ];
            default:
                return [];
        }
    };

    const features = getFeatures(user?.UserRole);

    return (
        <div className="dashboard-container">
            <Header />

            <main>
                <h2>{user?.UserRole} Dashboard</h2>
                <div className="dashboard-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="dashboard-card">
                            <h3>{feature.title}</h3>
                            <p>{feature.desc}</p>
                        </div>
                    ))}
                    {features.length === 0 && (
                        <p>No specific features available for your role.</p>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
