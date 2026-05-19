import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

function PackagesEdit() {
    const { id } = useParams();
    const [packageData, setPackageData] = useState({
        name: "",
        meals: [],
        calories: 0,
    });
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [availableMeals, setAvailableMeals] = useState([]);
    const [selectedMealId, setSelectedMealId] = useState("");
    const [editingMealIndex, setEditingMealIndex] = useState(null);
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const navigate = useNavigate();

    const getMealId = (meal) => meal?.id ?? meal?._id;

    useEffect(() => {
        const fetchPackageData = async () => {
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
                const data = response.data?.package ?? response.data?.data ?? response.data;
                setPackageData({
                    name: data.name ?? "",
                    meals: Array.isArray(data.meals) ? data.meals : [],
                    calories: data.calories ?? 0,
                });
            } catch (error) {
                setError("Failed to fetch package data.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchPackageData();
    }, [backendUrl, id]);

    useEffect(() => {
        const fetchMeals = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await axios.get(`${backendUrl}/meals`, {
                    headers: token ? { Authorization: `Bearer ${token}` } : {},
                });
                setAvailableMeals(response.data.meals || response.data);
            } catch (error) {
                console.error("Failed to fetch meals");
            }
        };
        fetchMeals();
    }, [backendUrl]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setPackageData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleAddMeal = () => {
        if (!selectedMealId) return;
        const mealToAdd = availableMeals.find(
            (meal) => String(getMealId(meal)) === String(selectedMealId),
        );
        if (mealToAdd) {
            if (editingMealIndex !== null) {
                const updatedMeals = [...packageData.meals];
                updatedMeals[editingMealIndex] = mealToAdd;
                setPackageData((prevData) => ({
                    ...prevData,
                    meals: updatedMeals,
                }));
                setEditingMealIndex(null);
            } else {
                setPackageData((prevData) => ({
                    ...prevData,
                    meals: [...prevData.meals, mealToAdd],
                }));
            }
            setSelectedMealId("");
        }
    };

    const handleDeleteMeal = (index) => {
        setPackageData((prevData) => ({
            ...prevData,
            meals: prevData.meals.filter((_, i) => i !== index),
        }));
        setEditingMealIndex(null);
    };

    const handleEditMeal = (index) => {
        setEditingMealIndex(index);
        setSelectedMealId(String(getMealId(packageData.meals[index]) ?? ""));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            await axios.put(`${backendUrl}/Packages/${id}`, packageData, {
                headers: token ? { Authorization: `Bearer ${token}` } : {},
            });
            navigate(`/packages/${id}`);
        }
        catch (error) {
            setError("Failed to update package.");
        }
    };

    return (
        <main className="form-page">
            <section className="form-header">
                <span className="form-kicker">Package configuration</span>
                <h1>Edit Package</h1>
                <p>Refine meals included in this package and keep the nutrition plan organized.</p>
            </section>

            {isLoading ? (
                <p className="entity-state">Loading package data...</p>
            ) : error ? (
                <p className="entity-state" role="alert">{error}</p>
            ) : (
                <form className="form-card" onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <label className="form-field">
                            <span>Package Name</span>
                            <input
                                type="text"
                                name="name"
                                value={packageData.name}
                                disabled
                            />
                        </label>

                        <label className="form-field">
                            <span>Select Meal</span>
                            <select value={selectedMealId} onChange={(e) => setSelectedMealId(e.target.value)}>
                                <option value="">Select a meal</option>
                                {availableMeals.map((meal) => (
                                    <option key={getMealId(meal)} value={String(getMealId(meal))}>
                                        {meal.name}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <div className="form-actions-row">
                        <button className="form-secondary-button" type="button" onClick={handleAddMeal}>
                            {editingMealIndex !== null ? "Update Meal" : "Add Meal"}
                        </button>
                        {editingMealIndex !== null && (
                            <button
                                className="form-secondary-button"
                                type="button"
                                onClick={() => { setEditingMealIndex(null); setSelectedMealId(""); }}
                            >
                                Cancel
                            </button>
                        )}
                    </div>

                    <div className="form-list-wrap">
                        <label className="form-list-title">Meals in package</label>
                        <ul className="form-item-list">
                            {packageData.meals.map((meal, index) => (
                                <li key={getMealId(meal) || index} className="form-item-row">
                                    <span>{meal.name || meal}</span>
                                    <div className="form-item-actions">
                                        <button type="button" onClick={() => handleEditMeal(index)}>
                                            Edit
                                        </button>
                                        <button type="button" onClick={() => handleDeleteMeal(index)}>
                                            Delete
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <button className="form-primary-button" type="submit">Save Changes</button>
                </form>
            )}
        </main>
    );
}

export default PackagesEdit;