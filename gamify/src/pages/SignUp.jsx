import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function SignUpPage() {
    const nav = useNavigate();
    // CHANGED: Reverted state to use 'name'
    const [name, setName] = useState("");
    const [classLevel, setClassLevel] = useState("6");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const submit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        // CHANGED: Check for 'name'
        if (!name.trim() || !password.trim()) {
            setError("Please fill out all fields.");
            return;
        }
        
        if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        setError("");
        setSuccess("");

        try {
            // CHANGED: Send 'name' to the backend
            const response = await axios.post("http://localhost:5001/api/auth/register", {
                name: name.trim(),
                classLevel: Number(classLevel),
                password,
            });

            if (response.data.success) {
                setSuccess("Account created! Redirecting to login...");
                setTimeout(() => {
                    nav("/login");
                }, 2000);
            }
        } catch (err) {
            if (err.response && err.response.data) {
                setError(err.response.data.message);
            } else {
                setError("An unknown error occurred. Please try again.");
            }
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="w-full max-w-md mx-auto px-4 py-10">
                <div className="bg-white shadow-lg border rounded-lg p-8">
                    <h1 className="text-2xl text-center text-gray-800 font-bold mb-6">
                        Create an Account
                    </h1>
                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            {/* CHANGED: Label text to 'Your Name' */}
                            <label className="block text-gray-700 font-bold text-sm mb-1">Your Name</label>
                            <input
                                // CHANGED: value and onChange to use 'name' state
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full border rounded-md text-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g., Swayam Shivam"
                            />
                        </div>
                        {/* Other fields remain the same */}
                        <div>
                            <label className="block text-gray-700 font-bold text-sm mb-1">Class</label>
                            <select
                                value={classLevel}
                                onChange={(e) => setClassLevel(e.target.value)}
                                className="w-full text-gray-700 border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="6">Class 6</option>
                                <option value="7">Class 7</option>
                                <option value="8">Class 8</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-bold text-sm mb-1">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full border rounded-md text-gray-700 px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Create a password (min. 6 characters)"
                                />
                                <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-blue-600 hover:underline" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-bold text-sm mb-1">Confirm Password</label>
                            <input
                                type={showPassword ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full border rounded-md text-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Confirm your password"
                            />
                        </div>
                        {error && <p className="text-sm text-center text-red-600 font-bold">{error}</p>}
                        {success && <p className="text-sm text-center text-green-600 font-bold">{success}</p>}
                        <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded-md transition duration-200">
                            Sign Up
                        </button>
                    </form>
                    <div className="text-center mt-6">
                        <p className="text-sm text-gray-600">
                            Already have an account?{" "}
                            <Link to="/login" className="font-bold text-blue-600 hover:underline">
                                Login
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}