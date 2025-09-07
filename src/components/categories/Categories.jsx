import React, { useEffect, useState } from "react";
import axios from "axios";
import base_url from "../../redux/Baseurl";

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const categoriesApiUrl = `${base_url}/category/categories`;

    useEffect(() => {
        async function fetchCategories() {
            setLoading(true);
            try {
                const response = await axios.get(categoriesApiUrl);
                setCategories(response.data.categories || response.data);
            } catch (err) {
                setError(err.message || 'Failed to load categories');
            } finally {
                setLoading(false);
            }
        }
        fetchCategories();
    }, [categoriesApiUrl]);

    if (loading) return <p className="text-center mt-10">Loading categories...</p>;
    if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
    if (categories.length === 0) return <p className="text-center mt-10">No categories found.</p>;

    return (
        <div className="w-full h-auto  py-4  mt-20 px-2">
            <h2 className="text-responsive font-PlusJakarta mb-5 uppercase font-semibold tracking-widest text-center text-xl sm:text-2xl md:text-3xl">
                Categories
            </h2>
            <div className="grid grid-cols-2 mt-20 w-full  md:grid-cols-4 grid-flow-cols gap-4">
                {categories.map(category => (
                    <div
                        key={category._id}
                        className="flex flex-col items-center space-y-4 rounded-full bg-gray-50"
                        // style={{ height: "400px" }}
                    >
                        {category.images && category.images.length > 0 && (
                            <img
                                src={category.images[0].url}
                                alt={category.name}
                                className="w-full h-auto object-cover rounded-full"
                                style={{ maxHeight: "600px", width: "auto",  borderRadius: "9999px" }}
                            />
                        )}
                        <h3 className="text-center text-lg uppercase tracking-widest mt-5 font-PlusJakarta ">{category.name}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Categories;
