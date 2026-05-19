import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

const ACTIVITY_MULTIPLIERS = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    veryActive: 1.9,
};

function CaloriesForm() {
    const [age, setAge] = useState('');
    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    const [sex, setSex] = useState('male');
    const [activityLevel, setActivityLevel] = useState('moderate');
    const [goal, setGoal] = useState('maintain');
    const [calories, setCalories] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const ageNum = Number(age);
        const weightNum = Number(weight);
        const heightNum = Number(height);

        if (ageNum <= 0 || weightNum <= 0 || heightNum <= 0) {
            setCalories(null);
            return;
        }

        const bmr =
            sex === 'male'
                ? 10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5
                : 10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161;

        const tdee = bmr * ACTIVITY_MULTIPLIERS[activityLevel];

        let targetCalories = tdee;
        if (goal === 'lose') targetCalories -= 500;
        if (goal === 'gain') targetCalories += 300;

        const calculatedCalories = Math.round(targetCalories);
        setCalories(calculatedCalories);
        localStorage.setItem('calories', String(calculatedCalories));
        localStorage.setItem('pendingCaloriesSignup', 'true');
        navigate('/sign-up', { state: { calories: calculatedCalories } });
    };

    useEffect(()=>{
        if (calories !== null) {
            localStorage.setItem('calories', String(calories));
        }
    },[calories])
    return (
        <form onSubmit={handleSubmit}>
            <h2>Calories Calculator</h2>

            <label htmlFor="age">Age</label>
            <input
                id="age"
                type="number"
                min="1"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
            />

            <label htmlFor="weight">Weight (kg)</label>
            <input
                id="weight"
                type="number"
                min="1"
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
            />

            <label htmlFor="height">Height (cm)</label>
            <input
                id="height"
                type="number"
                min="1"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                required
            />

            <label htmlFor="sex">Sex</label>
            <select id="sex" value={sex} onChange={(e) => setSex(e.target.value)}>
                <option value="male">Male</option>
                <option value="female">Female</option>
            </select>

            <label htmlFor="activityLevel">Activity Level</label>
            <select
                id="activityLevel"
                value={activityLevel}
                onChange={(e) => setActivityLevel(e.target.value)}
            >
                <option value="sedentary">Sedentary</option>
                <option value="light">Light (1-3 days/week)</option>
                <option value="moderate">Moderate (3-5 days/week)</option>
                <option value="active">Active (6-7 days/week)</option>
                <option value="veryActive">Very active (physical job)</option>
            </select>

            <label htmlFor="goal">Goal</label>
            <select id="goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
                <option value="lose">Lose Weight</option>
                <option value="maintain">Maintain</option>
                <option value="gain">Gain Weight</option>
            </select>

            <button type="submit">Calculate</button>

            {calories !== null && <p>Estimated daily calories: {calories} kcal</p>}
        </form>
    );
}

export default CaloriesForm;

