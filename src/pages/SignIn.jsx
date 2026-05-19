import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';

function SignIn({ setUser }) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/auth/sign-in`, formData);
      const token = response.data.token;

      const userInfo = JSON.parse(atob(token.split('.')[1])).payload;
      const storedCalories = Number(localStorage.getItem('calories')) || null;
      setUser({
        ...userInfo,
        calories: userInfo.calories ?? storedCalories,
      });
      localStorage.setItem('token', token);

      navigate('/dashboard');
    } catch (err) {
      setErrorMessage(err.response?.data?.err || 'An error occurred during sign in');
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-frame auth-rich-frame">
        <aside className="auth-side-panel">
          <span className="auth-chip">Welcome back</span>
          <h2>Track your meals with confidence</h2>
          <p>Continue your wellness journey with your personalized dashboard and meal plans.</p>
          <ul className="auth-side-list">
            <li>Quick daily calorie overview</li>
            <li>Meal and package recommendations</li>
            <li>A calm, focused nutrition workflow</li>
          </ul>
        </aside>

        <div className="auth-form-panel">
          <h1>Sign In</h1>
          <p className="auth-subtitle">Access your account and continue your progress.</p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
            <label htmlFor="username">Username:</label>
            <input
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              required
            />
            </div>
            <div className="auth-field">
            <label htmlFor="password">Password:</label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            </div>
            <button className="auth-primary-btn" type="submit">Sign In</button>
          </form>
          {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
        </div>
      </div>
    </section>
  );
}

export default SignIn;