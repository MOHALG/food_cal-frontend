import { Link } from "react-router";


function Meals({ meals }) {
    return (
        <div>
            <h1>Meals</h1>
            {meals.map(meal => (
                <div key={meal.id}>
                    <h2>{meal.name}</h2>
                    <p>Calories: {meal.calories}</p>
                    <Link to={`/meals/${meal.id}`}>View Details</Link>
                </div>
            ))}

        </div>
    )
}


export default Meals