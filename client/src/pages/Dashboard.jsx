import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Mail, Settings, X, Search } from 'lucide-react';
import '../App.css';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            navigate('/login');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!user) return null;

    return (
        <div className="login-page-wrapper">
            <div className="dashboard-card">
                <div className="dashboard-header">
                    <h2>Welcome, {user.name}</h2>
                    <button onClick={handleLogout} className="dashboard-logout-btn">
                        <LogOut size={16} /> Logout
                    </button>
                </div>

                <div className="user-profile-section">
                    <div className="profile-item">
                        <User className="profile-icon" />
                        <div>
                            <span className="profile-label">Name</span>
                            <p className="profile-value">{user.name}</p>
                        </div>
                    </div>
                    <div className="profile-item">
                        <Mail className="profile-icon" />
                        <div>
                            <span className="profile-label">Email</span>
                            <p className="profile-value">{user.email}</p>
                        </div>
                    </div>
                </div>

                <h3 className="section-title">User Management</h3>
                <div className="table-responsive">
                    <table className="custom-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>Date Created</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>1</td>
                                <td className="user-cell">
                                    <img src="https://i.pravatar.cc/150?u=1" alt="Avatar" className="table-avatar" />
                                    <span>Michael Holz</span>
                                </td>
                                <td>04/10/2013</td>
                                <td>Admin</td>
                                <td><span className="status-dot active"></span> Active</td>
                                <td className="action-cell">
                                    <button className="action-btn settings"><i className="icon-settings">⚙</i></button>
                                    <button className="action-btn delete"><i className="icon-delete">✖</i></button>
                                </td>
                            </tr>
                            <tr>
                                <td>2</td>
                                <td className="user-cell">
                                    <img src="https://i.pravatar.cc/150?u=2" alt="Avatar" className="table-avatar" />
                                    <span>Paula Wilson</span>
                                </td>
                                <td>05/08/2014</td>
                                <td>Publisher</td>
                                <td><span className="status-dot active"></span> Active</td>
                                <td className="action-cell">
                                    <button className="action-btn settings"><i className="icon-settings">⚙</i></button>
                                    <button className="action-btn delete"><i className="icon-delete">✖</i></button>
                                </td>
                            </tr>
                            <tr>
                                <td>3</td>
                                <td className="user-cell">
                                    <img src="https://i.pravatar.cc/150?u=3" alt="Avatar" className="table-avatar" />
                                    <span>Antonio Moreno</span>
                                </td>
                                <td>11/05/2015</td>
                                <td>Publisher</td>
                                <td><span className="status-dot suspended"></span> Suspended</td>
                                <td className="action-cell">
                                    <button className="action-btn settings"><i className="icon-settings">⚙</i></button>
                                    <button className="action-btn delete"><i className="icon-delete">✖</i></button>
                                </td>
                            </tr>
                            <tr>
                                <td>4</td>
                                <td className="user-cell">
                                    <img src="https://i.pravatar.cc/150?u=4" alt="Avatar" className="table-avatar" />
                                    <span>Mary Saveley</span>
                                </td>
                                <td>06/09/2016</td>
                                <td>Reviewer</td>
                                <td><span className="status-dot active"></span> Active</td>
                                <td className="action-cell">
                                    <button className="action-btn settings"><i className="icon-settings">⚙</i></button>
                                    <button className="action-btn delete"><i className="icon-delete">✖</i></button>
                                </td>
                            </tr>
                            <tr>
                                <td>5</td>
                                <td className="user-cell">
                                    <img src="https://i.pravatar.cc/150?u=5" alt="Avatar" className="table-avatar" />
                                    <span>Martin Sommer</span>
                                </td>
                                <td>12/08/2017</td>
                                <td>Moderator</td>
                                <td><span className="status-dot inactive"></span> Inactive</td>
                                <td className="action-cell">
                                    <button className="action-btn settings"><Settings size={16} /></button>
                                    <button className="action-btn delete"><X size={16} /></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
