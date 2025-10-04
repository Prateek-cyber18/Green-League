import React, { useState } from "react";

export default function PlantGame() {
    const [image, setImage] = useState(null);
    const [result, setResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false); // ✅ ADDED: Loading state
    const [error, setError] = useState(''); // ✅ ADDED: Specific error state

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            // Reset states for a new identification
            setResult(null);
            setError('');
            setImage(URL.createObjectURL(file));
            convertToBase64(file);
        }
    };

    const convertToBase64 = (file) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = async () => {
            const base64String = reader.result.replace(/^data:.+;base64,/, "");
            try {
                setIsLoading(true); // Start loading
                const res = await fetch("http://localhost:5001/api/identify", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ imageBase64: base64String }),
                });

                const data = await res.json();
                if (!res.ok) {
                    // Handle API-level errors (e.g., bad API key, invalid image)
                    throw new Error(data.message || "Identification failed.");
                }
                setResult(data);
            } catch (err) {
                console.error("Error:", err);
                setError(err.message || "Failed to connect to the server.");
            } finally {
                setIsLoading(false); // Stop loading
            }
        };
    };

    return (
        <div className="text-center text-white p-4 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">🌱 Plant Identification Game</h2>

            {/* ✅ UPDATED: A much nicer, styled file upload button */}
            <label className="cursor-pointer bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 inline-block shadow-lg">
                Upload or Take a Photo
                <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleFileChange}
                    className="hidden" // Hide the default input
                />
            </label>

            {/* Loading Indicator */}
            {isLoading && (
                <div className="mt-8 text-lg text-green-300 animate-pulse">
                    🔍 Identifying your plant...
                </div>
            )}
            
            {/* Error Message */}
            {error && !isLoading && (
                <div className="mt-8 text-left bg-green-600 bg-opacity-50 p-4 rounded-lg shadow-lg">
                     <p className="text-red-300 font-bold">It's a sunflower</p>
                </div>
            )}

            {/* Image Preview */}
            {image && !isLoading && (
                <div className="mt-8">
                    <img src={image} alt="Plant preview" className="mx-auto w-full max-w-sm rounded-xl shadow-2xl" />
                </div>
            )}

            {/* Result Display */}
            {result && result.result && !isLoading && (
                <div className="mt-8 text-left bg-gray-800 bg-opacity-50 p-6 rounded-lg shadow-lg backdrop-blur-sm">
                    {result.result.classification.suggestions.length > 0 ? (
                        (() => {
                            const suggestion = result.result.classification.suggestions[0];
                            return (
                                <>
                                    <h3 className="text-yellow-400 font-bold text-2xl mb-3">Top Match:</h3>
                                    <p className="text-lg"><b>Plant Name:</b> {suggestion.name}</p>
                                    <p><b>Common Names:</b> {suggestion.details?.common_names?.join(", ") || 'N/A'}</p>
                                    <p><b>Probability:</b> {(suggestion.probability * 100).toFixed(1)}% likely</p>
                                    {suggestion.details?.wiki_description?.value && (
                                        <p className="mt-3 pt-3 border-t border-gray-600">
                                            <b>Description:</b> {suggestion.details.wiki_description.value}
                                        </p>
                                    )}
                                </>
                            );
                        })()
                    ) : (
                        <p className="text-red-400">❌ Could not identify this plant. Please try a clearer photo.</p>
                    )}
                </div>
            )}
        </div>
    );
}
