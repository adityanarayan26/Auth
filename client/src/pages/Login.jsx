import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Lock } from 'lucide-react';
import api from '../api/axios';
import '../App.css';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { email, password } = formData;

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', formData);
            // Token is now handled by HttpOnly cookie
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/dashboard');
        } catch (err) {
            if (err.response && err.response.data) {
                setError(err.response.data.msg);
            } else {
                setError('Something went wrong');
            }
        }
    };

    return (
        <div className="login-page-wrapper">
            <div className="login-card">
                <div className="login-header-badge">
                    SIGN IN
                </div>

                <div className="icon-circle-container">
                    <div className="user-icon-circle">
                        <User size={40} />
                    </div>
                </div>

                {error && <p className="server-error">{error}</p>}

                <form className="login-form" onSubmit={onSubmit}>
                    <div className="input-wrapper">
                        <User className="input-icon" />
                        <input
                            type="email"
                            name="email"
                            className="custom-input"
                            placeholder="username"
                            value={email}
                            onChange={onChange}
                            required
                        />
                    </div>
                    <div className="input-wrapper">
                        <Lock className="input-icon" />
                        <input
                            type="password"
                            name="password"
                            className="custom-input"
                            placeholder="password"
                            value={password}
                            onChange={onChange}
                            required
                        />
                    </div>

                    <div className="login-options flex justify-between w-full">
                        <label className="remember-me">
                            <input type="checkbox" />
                            Remember me
                        </label>
                        <Link to="#" className="forgot-password">
                            Forgot your password?
                        </Link>
                    </div>

                    <button type="submit" className="login-submit-btn">
                        LOGIN
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
