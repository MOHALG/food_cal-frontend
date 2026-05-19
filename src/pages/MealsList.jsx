import {useState, useEffect} from 'react'
import axios from 'axios'
import { Link } from 'react-router'

function MealsList() {
    const [meals, setMeals] = useState([]);
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const resolveMealImage = (meal) => meal?.picture ?? meal?.imageUrl ?? meal?.image ?? meal?.photoUrl ?? '';

    useEffect(() => {
        const fetchMeals = async () => {
            try {
                const response = await axios.get(`${backendUrl}/meals`);
                const mealList = Array.isArray(response.data)
                    ? response.data
                    : Array.isArray(response.data?.meals)
                        ? response.data.meals
                        : [];
                setMeals(mealList);
            } catch (error) {
                console.error('Error fetching meals:', error);
                setMeals([]);
            }
        };
        fetchMeals();
    }, []);

    return (
        <main className="entity-page">
            <section className="entity-header">
                <span className="entity-kicker">Meals collection</span>
                <h1>Meals List</h1>
                <p>Discover fresh meal ideas with practical nutrition balance for everyday routines.</p>
                <Link to="/meals/new" className="entity-primary-link">Create New Meal</Link>
            </section>

            <ul className="entity-grid meals-grid">
                {meals.map((meal) => (
                    <li key={meal.id ?? meal._id} className="entity-card meal-card">
                        {resolveMealImage(meal) ? (
                            <img
                                className="entity-card-image"
                                src={resolveMealImage(meal)}
                                alt={meal.name ? `Meal ${meal.name}` : 'Meal image'}
                            />
                        ) : null}
                        <div className="entity-card-body">
                            <h2>{meal.name}</h2>
                            <p>{meal.calories ? `${meal.calories} calories` : 'Calories not specified yet'}</p>
                            <Link to={`/meals/${meal.id ?? meal._id}`} className="entity-inline-link">
                                View meal details
                            </Link>
                        </div>
                    </li>
                ))}
            </ul>
        </main>
    )
}

export default MealsList;
