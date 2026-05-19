import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router";





function PackagesList() {
    const [packages, setPackages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const resolvePackageImage = (pkg) => pkg?.picture ?? pkg?.imageUrl ?? pkg?.image ?? pkg?.photoUrl ?? '';

    useEffect(() => {
        const fetchPackages = async () => {
            try {
                setIsLoading(true);
                setError("");

                const token = localStorage.getItem("token");
                const response = await axios.get(`${backendUrl}/Packages`, {
                    headers: token ? { Authorization: `Bearer ${token}` } : {},
                });
                const packageList = Array.isArray(response.data)
                    ? response.data
                    : Array.isArray(response.data?.packages)
                        ? response.data.packages
                        : [];
                setPackages(packageList);
            }
            catch (error) {
                console.error("Error fetching packages:", error);
                setPackages([]);
                setError("Could not load packages. Please check backend/API and try again.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchPackages();
    }, [backendUrl]);

    return (
        <main className="entity-page">
            <section className="entity-header">
                <span className="entity-kicker">Nutrition bundles</span>
                <h1>Packages List</h1>
                <p>Browse curated packages built to make meal planning simpler and more consistent.</p>
            </section>

            {isLoading && <p className="entity-state">Loading packages...</p>}
            {!isLoading && error && <p className="entity-state" role="alert">{error}</p>}
            {!isLoading && !error && packages.length === 0 && <p className="entity-state">No packages found.</p>}

            <ul className="entity-grid packages-grid">
                {packages.map((pkg) => (
                    <li key={pkg.id ?? pkg._id} className="entity-card package-card">
                        {resolvePackageImage(pkg) ? (
                            <img
                                className="entity-card-image"
                                src={resolvePackageImage(pkg)}
                                alt={pkg.name ? `Package ${pkg.name}` : 'Package image'}
                            />
                        ) : null}
                        <div className="entity-card-body">
                            <h2>{pkg.name}</h2>
                            <p>{pkg.description ?? 'A structured set of meals for balanced nutrition.'}</p>
                            <Link to={`/packages/${pkg.id ?? pkg._id}`} className="entity-inline-link">
                                View package details
                            </Link>
                        </div>
                    </li>
                ))}
            </ul>
        </main>
    );
}



export default PackagesList