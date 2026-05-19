import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router";





function MealsDetails() {
    const { id } = useParams();
    const [mealDetails, setMealDetails] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const mealImage = mealDetails?.picture ?? mealDetails?.imageUrl ?? mealDetails?.image ?? mealDetails?.photoUrl ?? '';

    useEffect(() => {
        const fetchMealDetails = async () => {
            if (!id) {
                setIsLoading(false);
                setError("Missing meal id in URL.");
                return;
            }

            try {
                setIsLoading(true);
                setError("");
                const token = localStorage.getItem("token");
                const response = await axios.get(`${backendUrl}/meals/${id}`, {
                    headers: token ? { Authorization: `Bearer ${token}` } : {},
                });
                console.log("Meal details response:", response.data);
                const details = response.data?.meal ?? response.data?.data ?? response.data;
                setMealDetails(details ?? null);
            } catch (error) {
                console.error("Error fetching meal details:", error);
                setMealDetails(null);
                setError("Could not load meal details. Please check backend/API and try again.");
            }
            finally {
                setIsLoading(false);
            }
        };
        fetchMealDetails();
    }, [backendUrl, id]);

    return (
        <main className="entity-page entity-details-page">
            <section className="entity-header">
                <span className="entity-kicker">Meal profile</span>
                <h1>Meal Details</h1>
            </section>

            {isLoading && <p className="entity-state">Loading meal details...</p>}
            {!isLoading && error && <p className="entity-state" role="alert">{error}</p>}
            {!isLoading && !error && mealDetails && (
                <section className="entity-details-card">
                    {mealImage ? (
                        <img
                            className="entity-details-image"
                            src={mealImage}
                            alt={mealDetails.name ? `Meal ${mealDetails.name}` : 'Meal image'}
                        />
                    ) : null}

                    <div className="entity-details-content">
                        <h2>{mealDetails.name}</h2>
                        <p className="entity-highlight">Calories: {mealDetails.calories ?? 'N/A'}</p>
                        <ul className="entity-details-list">
                            <li>Protein Source: {mealDetails.proteinsource ?? 'Not specified'}</li>
                            <li>Carb Source: {mealDetails.carbsource ?? 'Not specified'}</li>
                            <li>Fat Source: {mealDetails.fatsource ?? 'Not specified'}</li>
                        </ul>

                        <Link to="/meals" className="entity-inline-link">Back to Meals List</Link>
                    </div>
                </section>
            )}
        </main>
    );
}

export default MealsDetails;
