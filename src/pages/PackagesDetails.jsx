import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router";

function PackagesDetails() {
    const { id } = useParams();
    const [packageDetails, setPackageDetails] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const packageImage = packageDetails?.picture ?? packageDetails?.imageUrl ?? packageDetails?.image ?? packageDetails?.photoUrl ?? '';

    useEffect(() => {
        const fetchPackageDetails = async () => {
            if (!id) {
                setIsLoading(false);
                setError("Missing package id in URL.");
                return;
            }

            try {
                setIsLoading(true);
                setError("");

                const token = localStorage.getItem("token");
                const response = await axios.get(`${backendUrl}/Packages/${id}`, {
                    headers: token ? { Authorization: `Bearer ${token}` } : {},
                });

                const details = response.data?.package ?? response.data?.data ?? response.data;
                setPackageDetails(details ?? null);
            } catch (error) {
                console.error("Error fetching package details:", error);
                setPackageDetails(null);
                setError("Could not load package details. Please check backend/API and try again.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchPackageDetails();
    }, [backendUrl, id]);

    return (
        <main className="entity-page entity-details-page">
            <section className="entity-header">
                <span className="entity-kicker">Package profile</span>
                <h1>Package Details</h1>
            </section>

            {isLoading && <p className="entity-state">Loading package details...</p>}
            {!isLoading && error && <p className="entity-state" role="alert">{error}</p>}
            {!isLoading && !error && packageDetails && (
                <section className="entity-details-card">
                    {packageImage ? (
                        <img
                            className="entity-details-image"
                            src={packageImage}
                            alt={packageDetails.name ? `Package ${packageDetails.name}` : 'Package image'}
                        />
                    ) : null}

                    <div className="entity-details-content">
                        <h2>{packageDetails.name}</h2>
                        <p className="entity-highlight">{packageDetails.description ?? 'No description available yet.'}</p>
                    {Array.isArray(packageDetails.meals) && packageDetails.meals.length > 0 && (
                        <ul className="entity-details-list">
                            {packageDetails.meals.map((meal, index) => (
                                <li key={meal.id ?? meal._id ?? meal.name ?? index}>
                                    {meal.name ?? String(meal)}
                                </li>
                            ))}
                        </ul>
                    )}

                        <div className="entity-actions-row">
                            <Link to="/packages" className="entity-inline-link">Back to Packages List</Link>
                            <button className="entity-action-button" onClick={() => window.location.href = `/packages/${id}/edit`}>
                                Edit Package
                            </button>
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}

export default PackagesDetails;
