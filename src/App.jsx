import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router';
import Homepage from './pages/Homepage';
import SignUp from './pages/Signup';
import SignIn from './pages/SignIn';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import CaloriesCalculator from './pages/CaloriesCalculator';
import PackagesList from './pages/PackagesList';
import PackagesDetails from './pages/PackagesDetails';
import PackagesEdit from './pages/PackagesEdit';
import MealsList from './pages/MealsList';
import MealsDetails from './pages/MealsDetails';
import MealsForm from './components/MealsForm';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  
  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedCalories = Number(localStorage.getItem('calories')) || null;

    if (token) {
      try {
        const userInfo = JSON.parse(atob(token.split('.')[1])).payload;
        setUser({
          ...userInfo,
          calories: userInfo.calories ?? storedCalories,
        });
      } catch (err) {
        console.error('Invalid token:', err);
        localStorage.removeItem('token');
      }
    }
  }, []);

  return (
    <div>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={!user ? <SignUp /> : <Navigate to='/dashboard'/>} />
        <Route path="/sign-in" element={!user ? <SignIn setUser={setUser} /> : <Navigate to='/dashboard'/>} />
        <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to='/sign-in'/>} />
        <Route path="/calories-calculator" element={!user ? <CaloriesCalculator/> : <Navigate to='/dashboard'/>} />
        <Route path="/packages" element={<PackagesList/>} />
        <Route path="/packages/:id" element={<PackagesDetails/>} />
        <Route path="/packages/:id/edit" element={<PackagesEdit/>} />
        <Route path="/meals" element={<MealsList/>} />
        <Route path="/meals/new" element={<MealsForm/>} />
        <Route path="/meals/:id" element={<MealsDetails/>} />

      </Routes>
    </div>
  );
}

export default App;