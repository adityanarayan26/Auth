import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Calendar, Lock } from 'lucide-react';
import api from '../api/axios';
import '../App.css';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        dob: '',
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { name, dob, email, password } = formData;

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/register', formData);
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
            <div className="login-card" style={{ height: 'auto', paddingBottom: '30px' }}>
                <div className="login-header-badge">
                    SIGN UP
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
                            type="text"
                            name="name"
                            className="custom-input"
                            placeholder="Full Name"
                            value={name}
                            onChange={onChange}
                            required
                        />
                    </div>

                    <div className="input-wrapper">
                        <Calendar className="input-icon" />
                        <input
                            type="date"
                            name="dob"
                            className="custom-input"
                            value={dob}
                            onChange={onChange}
                            required
                        />
                    </div>

                    <div className="input-wrapper">
                        <Mail className="input-icon" />
                        <input
                            type="email"
                            name="email"
                            className="custom-input"
                            placeholder="Email Address"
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
                            placeholder="Password"
                            value={password}
                            onChange={onChange}
                            required
                            minLength="6"
                        />
                    </div>

                    <button type="submit" className="login-submit-btn">
                        REGISTER
                    </button>

                    <div className="login-options" style={{ justifyContent: 'center', marginTop: '10px' }}>
                        <p style={{ margin: 0 }}>
                            Already have an account? <Link to="/login" className="forgot-password">Login</Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
