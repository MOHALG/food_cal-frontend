import { useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router';

function Signup() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  const routeCalories = Number(location.state?.calories);
  const storedCalories = Number(localStorage.getItem('calories'));
  const hasPendingCalories = localStorage.getItem('pendingCaloriesSignup') === 'true';
  const resolvedCalories =
    (routeCalories > 0 ? routeCalories : null) ??
    (hasPendingCalories && storedCalories > 0 ? storedCalories : null);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  async function handleSubmit(event){
    event.preventDefault()

    try {
      if (!resolvedCalories) {
        setErrorMessage('Please calculate your calories first.');
        navigate('/calories-calculator');
        return;
      }

      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/auth/sign-up`, {
        ...formData,
        calories: resolvedCalories,
      });
      localStorage.removeItem('pendingCaloriesSignup');
      navigate('/sign-in');
    } catch (err) {
      setErrorMessage(err.response?.data?.err || 'An error occurred during sign up');
    }
  };

  function existingUser() {
    navigate('/sign-in');
  }

  return (
    <section className="auth-page">
      <div className="auth-frame auth-rich-frame">
        <aside className="auth-side-panel">
          <span className="auth-chip">Get started</span>
          <h2>Build your healthy routine</h2>
          <p>Create your account and turn nutrition goals into a simple everyday system.</p>
          <ul className="auth-side-list">
            <li>Personalized daily calorie target</li>
            <li>Meal and package planning tools</li>
            <li>Clean, motivating dashboard experience</li>
          </ul>
        </aside>

        <div className="auth-form-panel">
          <h1>Sign Up</h1>
          <p className="auth-subtitle">Create your account and start tracking in minutes.</p>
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
            <button className="auth-primary-btn" type="submit">Sign Up</button>
            <button className="auth-secondary-btn" type="button" onClick={existingUser}>Already have an account? Sign In</button>
          </form>
          {resolvedCalories && <p className="auth-info">Estimated daily calories: {resolvedCalories} kcal</p>}
          {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
        </div>
      </div>
    </section>
  );
}

export default Signup;