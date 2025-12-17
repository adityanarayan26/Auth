import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    // We check for 'user' because HttpOnly cookies are not accessible to JS.
    // This assumes the user object presence means we are logged in.
    const user = localStorage.getItem('user');

    // If there is no user data, redirect to login page
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // If user exists, render the child routes (Dashboard)
    return <Outlet />;
};

export default ProtectedRoute;
